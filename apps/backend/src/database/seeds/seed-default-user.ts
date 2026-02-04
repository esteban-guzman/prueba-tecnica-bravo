import { AppDataSource } from '@/config/data-source';
import { UserTypeOrmEntity } from '@modules/auth/infrastructure/persistence/typeorm/entities/user.typeorm-entity';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

const run = async () => {
  await AppDataSource.initialize();

  const repo = AppDataSource.getRepository(UserTypeOrmEntity);

  const existing = await repo.findOneBy({ email: 'admin@example.com' });
  if (existing) {
    console.log('Default user already exists');
    await AppDataSource.destroy();

    return;
  }

  const passwordHash = await bcrypt.hash('admin123', 10);

  const user = repo.create({
    id: uuidv4(),
    email: 'admin@example.com',
    password: passwordHash,
    country: 'ES',
    roles: ['ADMIN', 'ANALYST'],
  });

  await repo.save(user);

  console.log('Default user created: admin@example.com / admin123');
  await AppDataSource.destroy();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
