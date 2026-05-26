import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from '../entities/rating.entity';
import { Store } from '../entities/store.entity';
import { SubmitRatingDto } from './dto/submit-rating.dto';

@Injectable()
export class RatingsService {
  constructor(
    @InjectRepository(Rating)
    private ratingRepo: Repository<Rating>,
    @InjectRepository(Store)
    private storeRepo: Repository<Store>,
  ) {}

  async countAll() {
    return this.ratingRepo.count();
  }

  async submit(userId: number, dto: SubmitRatingDto) {
    const store = await this.storeRepo.findOne({ where: { id: dto.storeId } });
    if (!store) throw new NotFoundException('Store not found');

    let rating = await this.ratingRepo.findOne({
      where: { userId, storeId: dto.storeId },
    });

    if (rating) {
      rating.value = dto.value;
    } else {
      rating = this.ratingRepo.create({
        userId,
        storeId: dto.storeId,
        value: dto.value,
      });
    }

    return this.ratingRepo.save(rating);
  }
}
