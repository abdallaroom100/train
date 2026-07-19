import mongoose, { Model } from "mongoose";

abstract class BaseRepository<T> {
  /**
   * defaultLimit for limiting number of  records
   */
  protected defaultLimit = 15;

  protected pagination = true;

  protected info = async (data: any[], page: number) => {
    const total = await this.model.countDocuments();
    return {
      totalRecords: total,
      totalPages: Math.ceil(Number(total) / this.defaultLimit),
      data,
      currentPage: page ? Number(page) : 1,
    };
  };
  constructor(protected model: Model<T>) {}

  create(data: Partial<T>) {
    return this.model.create(data);
  }
  update(id: string, data: Partial<T>) {
    return this.model.findByIdAndUpdate(id, data, {
      new: true,
    });
  }
  delete(id: string) {
    this.model.findByIdAndDelete(id);
  }

  async findById(id: string) {
    return await this.model.findById(id);
  }
  async findBy(fieldName: string, fieldValue: unknown) {
    return await this.model.findOne({ [`${fieldName}`]: fieldValue });
  }

  async list(page?: number) {
    if (this.pagination) {
      const documents = await this.model
        .find()
        .limit(this.defaultLimit)
        .skip(page ? Math.abs(page - 1) * this.defaultLimit : 0)
        .lean()
        .exec();

      return this.info(documents, page ? page : 1);
    }
    return this.model.find().lean().exec();
  }
}

export default BaseRepository;
