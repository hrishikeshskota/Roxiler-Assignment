import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { Role } from '../common/role.enum';
import { ListQueryDto } from '../common/list-query.dto';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private repo: Repository<User>,
  ) {}

  async create(data: {
    name: string;
    email: string;
    password: string;
    address: string;
    role: Role;
  }) {
    const hash = await bcrypt.hash(data.password, 10);
    const user = this.repo.create({
      name: data.name,
      email: data.email,
      password: hash,
      address: data.address,
      role: data.role,
    });
    return this.repo.save(user);
  }

  async createByAdmin(dto: CreateUserDto) {
    const existing = await this.findByEmail(dto.email.toLowerCase());
    if (existing) {
      throw new BadRequestException('Email already in use');
    }
    return this.create({
      name: dto.name.trim(),
      email: dto.email.toLowerCase(),
      password: dto.password,
      address: dto.address.trim(),
      role: dto.role,
    });
  }

  findByEmail(email: string) {
    return this.repo.findOne({ where: { email }, relations: ['ownedStore'] });
  }

  findById(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: ['ownedStore', 'ownedStore.ratings'],
    });
  }

  async updatePassword(id: number, password: string) {
    const hash = await bcrypt.hash(password, 10);
    await this.repo.update(id, { password: hash });
  }

  async countAll() {
    return this.repo.count();
  }

  async listForAdmin(query: ListQueryDto, roles?: Role[]) {
    const qb = this.repo
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.ownedStore', 'store')
      .leftJoinAndSelect('store.ratings', 'storeRatings');

    if (roles?.length) {
      qb.andWhere('user.role IN (:...roles)', { roles });
    }

    if (query.name) {
      qb.andWhere('user.name LIKE :name', { name: `%${query.name}%` });
    }
    if (query.email) {
      qb.andWhere('user.email LIKE :email', { email: `%${query.email}%` });
    }
    if (query.address) {
      qb.andWhere('user.address LIKE :address', { address: `%${query.address}%` });
    }
    if (query.role) {
      qb.andWhere('user.role = :role', { role: query.role });
    }

    const sortMap: Record<string, string> = {
      name: 'user.name',
      email: 'user.email',
      address: 'user.address',
      role: 'user.role',
    };
    const sortBy = sortMap[query.sortBy || 'name'] || 'user.name';
    qb.orderBy(sortBy, query.sortDir || 'ASC');

    const users = await qb.getMany();

    return users.map((u) => {
      const base = {
        id: u.id,
        name: u.name,
        email: u.email,
        address: u.address,
        role: u.role,
        rating: null as number | null,
      };

      if (u.role === Role.STORE_OWNER && u.ownedStore) {
        const ratings = u.ownedStore.ratings || [];
        if (ratings.length) {
          const sum = ratings.reduce((a, r) => a + r.value, 0);
          base.rating = Math.round((sum / ratings.length) * 10) / 10;
        } else {
          base.rating = 0;
        }
      }

      return base;
    });
  }

  async getDetails(id: number) {
    const user = await this.repo.findOne({
      where: { id },
      relations: ['ownedStore', 'ownedStore.ratings'],
    });
    if (!user) throw new NotFoundException('User not found');

    const result: Record<string, unknown> = {
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address,
      role: user.role,
    };

    if (user.role === Role.STORE_OWNER && user.ownedStore) {
      const ratings = user.ownedStore.ratings || [];
      result.rating =
        ratings.length > 0
          ? Math.round(
              (ratings.reduce((a, r) => a + r.value, 0) / ratings.length) * 10,
            ) / 10
          : 0;
    }

    return result;
  }
}
