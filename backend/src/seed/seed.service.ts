import { Injectable, OnModuleInit } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { Role } from '../common/role.enum';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(private usersService: UsersService) {}

  async onModuleInit() {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;
    if (!email || !password) return;

    const existing = await this.usersService.findByEmail(email.toLowerCase());
    if (existing) return;

    await this.usersService.create({
      name: process.env.ADMIN_NAME || 'System Administrator Account',
      email: email.toLowerCase(),
      password,
      address: process.env.ADMIN_ADDRESS || 'Default admin office address for the platform',
      role: Role.ADMIN,
    });

    console.log(`Seeded admin user: ${email}`);
  }
}
