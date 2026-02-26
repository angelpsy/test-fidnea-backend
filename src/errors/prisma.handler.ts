import { NotFoundError, BadRequestError, InternalServerError } from './http.errors.js';

export const handlePrismaError = (error: any, entityName: string) => {
  if (error.code === 'P2025') {
    throw new NotFoundError(`${entityName} not found`, 'ERR_NOT_FOUND');
  }
  
  if (error.code === 'P2002') {
    throw new BadRequestError(`${entityName} already exists`, 'ERR_DUPLICATE_ENTRY');
  }

  if (error.code === 'P2023') {
    throw new BadRequestError(`Invalid ${entityName} data format`, 'ERR_INVALID_FORMAT');
  }

  // Handle other Prisma codes as needed...
  console.error(`Prisma Error [${error.code}]:`, error);
  throw new InternalServerError(`Failed to operate on ${entityName}`, 'ERR_DB_OPERATION');
};
