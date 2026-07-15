// import mongoose, { Schema } from "mongoose";

// export const TypesMap = {
//   string: String,
//   number: Number,
//   boolean: Boolean,
//   date: Date,
//   objectId: Schema.Types.ObjectId,
//   mixed: Schema.Types.Mixed,
//   array: Array,
//   unique:{
//     type:Schema.Types.Mixed,
//     unique:true
//   }
// } as const;

// export type CastModel  =  Record<string, keyof typeof TypesMap>
// abstract class BaseModel {
//   protected modelName: string = "";
//   protected timestamps = false;
//   public createSchema = () => {
//     return new Schema(this.cast, {
//       timestamps:this.timestamps,
//     });
//   };

//   abstract cast: Record<string, keyof typeof TypesMap> ;
// }

// export default BaseModel;
import mongoose, { Schema } from "mongoose";

export const TypesMap = {
  string: String,
  number: Number,
  boolean: Boolean,
  date: Date,
  objectId: Schema.Types.ObjectId,
  mixed: Schema.Types.Mixed,
  array: Array,
  unique: {
    type: Schema.Types.Mixed,
    unique: true,
  },
} as const;

export type CastModel = Record<string, keyof typeof TypesMap>;

abstract class BaseModel {
  protected modelName = "";
  protected timestamps = false;

  abstract cast: CastModel;

  public createSchema = () => {
    let schemaFields: Record<string, typeof TypesMap[`${keyof typeof TypesMap}`]> = {};
    for (let [field, value] of Object.entries(this.cast)) {
      schemaFields[field] = TypesMap[value];
    }
    const modelSchema = new Schema(schemaFields, {
      timestamps: this.timestamps,
    });
    return mongoose.model(this.modelName,modelSchema)
  };
}

export default BaseModel;
