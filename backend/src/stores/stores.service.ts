import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from '../entities/store.entity';
import { Rating } from '../entities/rating.entity';
import { Role } from '../common/role.enum';
import { ListQueryDto } from '../common/list-query.dto';
import { UsersService } from '../users/users.service';
import { CreateStoreDto } from './dto/create-store.dto';

@Injectable()
export class StoresService {
  constructor(
    @InjectRepository(Store)
    private storeRepo: Repository<Store>,
    @InjectRepository(Rating)
    private ratingRepo: Repository<Rating>,
    private usersService: UsersService,
  ) {}

  async create(dto: CreateStoreDto) {
    const existing = await this.usersService.findByEmail(dto.ownerEmail.toLowerCase());
    if (existing) {
      throw new BadRequestException('Owner email already in use');
    }

    const owner = await this.usersService.create({
      name: dto.ownerName.trim(),
      email: dto.ownerEmail.toLowerCase(),
      password: dto.ownerPassword,
      address: dto.ownerAddress.trim(),
      role: Role.STORE_OWNER,
    });

    const store = this.storeRepo.create({
      name: dto.name.trim(),
      email: dto.email.toLowerCase(),
      address: dto.address.trim(),
      ownerId: owner.id,
    });

    return this.storeRepo.save(store);
  }

  async countAll() {
    return this.storeRepo.count();
  }

  private avgRating(ratings: { value: number }[]) {
    if (!ratings?.length) return 0;
    const sum = ratings.reduce((a, r) => a + r.value, 0);
    return Math.round((sum / ratings.length) * 10) / 10;
  }

  async listForAdmin(query: ListQueryDto) {
    const qb = this.storeRepo
      .createQueryBuilder('store')
      .leftJoinAndSelect('store.ratings', 'ratings');

    if (query.name) {
      qb.andWhere('store.name LIKE :name', { name: `%${query.name}%` });
    }
    if (query.email) {
      qb.andWhere('store.email LIKE :email', { email: `%${query.email}%` });
    }
    if (query.address) {
      qb.andWhere('store.address LIKE :address', {
        address: `%${query.address}%`,
      });
    }

    const sortMap: Record<string, string> = {
      name: 'store.name',
      email: 'store.email',
      address: 'store.address',
    };
    const sortBy = sortMap[query.sortBy || 'name'] || 'store.name';
    qb.orderBy(sortBy, query.sortDir || 'ASC');

    const stores = await qb.getMany();

    return stores.map((s) => ({
      id: s.id,
      name: s.name,
      email: s.email,
      address: s.address,
      rating: this.avgRating(s.ratings),
    }));
  }

  async listForUser(userId: number, search?: { name?: string; address?: string }) {
    const qb = this.storeRepo
      .createQueryBuilder('store')
      .leftJoinAndSelect('store.ratings', 'ratings');

    if (search?.name) {
      qb.andWhere('store.name LIKE :name', { name: `%${search.name}%` });
    }
    if (search?.address) {
      qb.andWhere('store.address LIKE :address', {
        address: `%${search.address}%`,
      });
    }

    qb.orderBy('store.name', 'ASC');
    const stores = await qb.getMany();

    const myRatings = await this.ratingRepo.find({ where: { userId } });
    const myMap = new Map(myRatings.map((r) => [r.storeId, r.value]));

    return stores.map((s) => ({
      id: s.id,
      name: s.name,
      address: s.address,
      overallRating: this.avgRating(s.ratings),
      myRating: myMap.get(s.id) ?? null,
    }));
  }

  async getOwnerDashboard(ownerId: number) {
    const store = await this.storeRepo.findOne({
      where: { ownerId },
      relations: ['ratings', 'ratings.user'],
    });

    if (!store) throw new NotFoundException('No store linked to this account');

    const raters = (store.ratings || []).map((r) => ({
      id: r.user.id,
      name: r.user.name,
      email: r.user.email,
      address: r.user.address,
      rating: r.value,
    }));

    return {
      storeName: store.name,
      averageRating: this.avgRating(store.ratings),
      raters,
    };
  }
}
