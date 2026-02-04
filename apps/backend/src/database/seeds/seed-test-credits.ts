/* eslint-disable no-case-declarations */
import { AppDataSource } from '@/config/data-source';
import { CreditTypeOrmEntity } from '@modules/credits/infrastructure/persistence/typeorm/entities/credit.typeorm-entity';
import { QueryDeepPartialEntity } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

const COUNTRIES = ['ES', 'MX', 'PT'] as const;
const CURRENCIES = { ES: 'EUR', MX: 'MXN', PT: 'EUR' };
const DOCUMENT_TYPES = { ES: 'DNI', MX: 'CURP', PT: 'NIF' };
const EMPLOYMENT_TYPES = ['EMPLOYED', 'SELF_EMPLOYED', 'CONTRACTOR', 'UNEMPLOYED', 'RETIRED'] as const;

const FIRST_NAMES = [
  'Juan',
  'María',
  'Carlos',
  'Ana',
  'Luis',
  'Carmen',
  'Pedro',
  'Laura',
  'Miguel',
  'Sofia',
  'José',
  'Isabel',
  'Francisco',
  'Patricia',
  'Antonio',
  'Lucía',
  'Manuel',
  'Elena',
  'David',
  'Marta',
];

const LAST_NAMES = [
  'García',
  'Rodríguez',
  'González',
  'Fernández',
  'López',
  'Martínez',
  'Sánchez',
  'Pérez',
  'Gómez',
  'Martín',
  'Jiménez',
  'Ruiz',
  'Hernández',
  'Díaz',
  'Moreno',
  'Muñoz',
  'Álvarez',
  'Romero',
  'Alonso',
  'Gutiérrez',
];

const DOMAINS = ['gmail.com', 'hotmail.com', 'yahoo.com', 'outlook.com', 'example.com'];

function generateDocumentNumber(country: string, index: number): string {
  const hash = (index * 17 + country.charCodeAt(0) * 31) % 1000000;

  switch (country) {
    case 'ES': // DNI: 8 dígitos + letra
      const dniNumber = String(hash).padStart(8, '0');
      const letters = 'TRWAGMYFPDXBNJZSQVHLCKE';
      const letter = letters[parseInt(dniNumber) % 23];
      return `${dniNumber}${letter}`;
    case 'MX': // CURP: 18 caracteres alfanuméricos
      const curpBase = `MEX${hash.toString().padStart(12, '0')}`;
      return `${curpBase}${String.fromCharCode(65 + (hash % 26))}${String.fromCharCode(65 + ((hash * 7) % 26))}`;
    case 'PT': // NIF: 9 dígitos
      return String(hash).padStart(9, '0');
    default:
      return String(hash).padStart(10, '0');
  }
}

function generatePhoneNumber(country: string, index: number): string {
  const hash = index * 23;
  switch (country) {
    case 'ES':
      return `+346${String(hash % 10000000).padStart(8, '0')}`;
    case 'MX':
      return `+52${String(55 + (hash % 10))}${String(hash % 10000000).padStart(8, '0')}`;
    case 'PT':
      return `+351${String(9 + (hash % 10))}${String(hash % 1000000).padStart(7, '0')}`;
    default:
      return `+1${String(hash % 1000000000).padStart(10, '0')}`;
  }
}

function generateEmail(firstName: string, lastName: string, index: number): string {
  const domain = DOMAINS[index % DOMAINS.length];
  const variant = index % 3 === 0 ? '' : index % 3 === 1 ? '.' : String(index);
  return `${firstName.toLowerCase()}${variant}${lastName.toLowerCase()}@${domain}`;
}

function getRandomElement<T>(array: readonly T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomFloat(min: number, max: number, decimals: number = 2): number {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

const run = async () => {
  console.log('🌱 Starting seed: Creating 50 test credit applications...');

  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(CreditTypeOrmEntity);

  const existingCount = await repo.count();
  if (existingCount >= 50) {
    console.log(`✅ Already have ${existingCount} credit applications. Skipping seed.`);
    await AppDataSource.destroy();
    return;
  }

  const creditsToCreate = 50 - existingCount;
  console.log(`📝 Creating ${creditsToCreate} new credit applications...`);

  const credits: Partial<CreditTypeOrmEntity>[] = [];
  const now = new Date();

  for (let i = 0; i < creditsToCreate; i++) {
    const country = getRandomElement(COUNTRIES);
    const currency = CURRENCIES[country];
    const documentType = DOCUMENT_TYPES[country];
    const firstName = getRandomElement(FIRST_NAMES);
    const lastName = getRandomElement(LAST_NAMES);
    const fullName = `${firstName} ${lastName}`;
    const documentNumber = generateDocumentNumber(country, i + existingCount);
    const phone = generatePhoneNumber(country, i + existingCount);
    const email = generateEmail(firstName, lastName, i + existingCount);

    // Generar montos realistas según país
    let requestedAmount: number;
    let monthlyIncome: number;

    if (country === 'MX') {
      requestedAmount = getRandomFloat(5000, 500000, 2); // MXN
      monthlyIncome = getRandomFloat(8000, 150000, 2);
    } else {
      requestedAmount = getRandomFloat(1000, 50000, 2); // EUR
      monthlyIncome = getRandomFloat(1500, 8000, 2);
    }

    const employmentType = getRandomElement(EMPLOYMENT_TYPES);
    const employmentMonths = getRandomInt(0, 120);

    // Distribuir estados de forma realista
    let status: string;
    let riskScore: number | null = null;
    let riskLevel: string | null = null;
    let riskFactors: Record<string, number> | null = null;
    let processedAt: Date | null = null;
    let rejectionReason: string | null = null;

    const statusRoll = Math.random();
    if (statusRoll < 0.15) {
      status = 'PENDING';
    } else if (statusRoll < 0.35) {
      status = 'RISK_EVALUATION';
    } else if (statusRoll < 0.45) {
      status = 'ADDITIONAL_REVIEW';
      riskScore = getRandomFloat(400, 549, 0);
      riskLevel = 'HIGH';
      riskFactors = {
        debtToIncome: getRandomFloat(60, 80, 1),
        creditHistory: getRandomFloat(40, 60, 1),
        employment: getRandomFloat(50, 70, 1),
        requestedAmount: getRandomFloat(50, 70, 1),
        documentVerification: 85,
      };
    } else if (statusRoll < 0.75) {
      status = 'APPROVED';
      riskScore = getRandomFloat(700, 850, 0);
      riskLevel = getRandomElement(['LOW', 'MEDIUM']);
      riskFactors = {
        debtToIncome: getRandomFloat(80, 100, 1),
        creditHistory: getRandomFloat(70, 95, 1),
        employment: getRandomFloat(75, 100, 1),
        requestedAmount: getRandomFloat(70, 100, 1),
        documentVerification: 85,
      };
      processedAt = new Date(now.getTime() - getRandomInt(0, 7) * 24 * 60 * 60 * 1000);
    } else if (statusRoll < 0.9) {
      status = 'REJECTED';
      riskScore = getRandomFloat(300, 549, 0);
      riskLevel = 'HIGH';
      riskFactors = {
        debtToIncome: getRandomFloat(30, 60, 1),
        creditHistory: getRandomFloat(20, 50, 1),
        employment: getRandomFloat(30, 60, 1),
        requestedAmount: getRandomFloat(30, 60, 1),
        documentVerification: 85,
      };
      processedAt = new Date(now.getTime() - getRandomInt(0, 7) * 24 * 60 * 60 * 1000);
      rejectionReason = getRandomElement([
        'High risk score',
        'Insufficient income',
        'Poor credit history',
        'High debt-to-income ratio',
        'Employment instability',
      ]);
    } else if (statusRoll < 0.95) {
      status = 'DISBURSED';
      riskScore = getRandomFloat(700, 850, 0);
      riskLevel = 'LOW';
      riskFactors = {
        debtToIncome: getRandomFloat(85, 100, 1),
        creditHistory: getRandomFloat(80, 100, 1),
        employment: getRandomFloat(85, 100, 1),
        requestedAmount: getRandomFloat(80, 100, 1),
        documentVerification: 85,
      };
      processedAt = new Date(now.getTime() - getRandomInt(1, 14) * 24 * 60 * 60 * 1000);
    } else {
      status = 'CANCELLED';
      rejectionReason = 'Cancelled by user';
      processedAt = new Date(now.getTime() - getRandomInt(0, 3) * 24 * 60 * 60 * 1000);
    }

    const createdAt = new Date(now.getTime() - getRandomInt(0, 30) * 24 * 60 * 60 * 1000);
    const updatedAt =
      status === 'PENDING' ? createdAt : new Date(createdAt.getTime() + getRandomInt(1, 7) * 24 * 60 * 60 * 1000);

    credits.push({
      id: uuidv4(),
      country,
      fullName,
      email,
      phone,
      documentType,
      documentNumber,
      requestedAmount: requestedAmount.toString(),
      monthlyIncome: monthlyIncome.toString(),
      currency,
      employmentType,
      employmentMonths,
      status,
      riskScore,
      riskLevel,
      riskFactors,
      rejectionReason,
      timezone: country === 'MX' ? 'America/Mexico_City' : country === 'PT' ? 'Europe/Lisbon' : 'Europe/Madrid',
      createdAt,
      updatedAt,
      processedAt,
      bankData: null,
    });
  }

  const batchSize = 10;
  for (let i = 0; i < credits.length; i += batchSize) {
    const batch = credits.slice(i, i + batchSize);
    await repo.insert(batch as unknown as QueryDeepPartialEntity<CreditTypeOrmEntity>[]);
    console.log(
      `✅ Created batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(credits.length / batchSize)} (${batch.length} credits)`,
    );
  }

  const finalCount = await repo.count();
  console.log(`\n🎉 Seed completed! Total credit applications: ${finalCount}`);
  console.log(`\n📊 Distribution by status:`);

  const statusCounts = await repo
    .createQueryBuilder('credit')
    .select('credit.status', 'status')
    .addSelect('COUNT(*)', 'count')
    .groupBy('credit.status')
    .getRawMany();

  statusCounts.forEach(({ status, count }) => {
    console.log(`   ${status}: ${count}`);
  });

  console.log(`\n📊 Distribution by country:`);
  const countryCounts = await repo
    .createQueryBuilder('credit')
    .select('credit.country', 'country')
    .addSelect('COUNT(*)', 'count')
    .groupBy('credit.country')
    .getRawMany();

  countryCounts.forEach(({ country, count }) => {
    console.log(`   ${country}: ${count}`);
  });

  await AppDataSource.destroy();
};

run().catch((err) => {
  console.error('❌ Error running seed:', err);
  process.exit(1);
});
