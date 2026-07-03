import mongoose, { Model } from "mongoose";

// interface Repository<T> {
//     model: Model<T>;
//     create: (data:Partial<T>)=>Promise<T>;
//     update:(id:string,data:Partial<T>)=>Promise<T>;
//     delete:(id:string)=>Promise<void;
// }

abstract class baseRepository<T> {
  constructor(protected model: Model<T>) {}

  create(data: Partial<T>) {
    return this.model.create(data);
  }
  update(id: string, data: Partial<T>) {
    return this.model.findByIdAndUpdate(id, data,{
      new:true
    });
  }
  delete(id: string) {
    this.model.findByIdAndDelete(id);
  }

  async findById(id:string){
   return await this.model.findById(id)
  }
 async findBy(fieldName:string, fieldValue:unknown){
   return await this.model.findOne({[`${fieldName}`]:fieldValue})
  }
}

export default baseRepository;
