export interface IBaseRepository<T> {
  save(entity: T): Promise<void>;
  findById(id: string): Promise<T | null>;
  findAll(filters?: T): Promise<{ data: T[]; total: number }>;
  delete(id: string): Promise<void>;
}
