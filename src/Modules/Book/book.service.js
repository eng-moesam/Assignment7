import { BooksCollection } from "../../DB/Models/Books.Models.js"
import { LogCollection } from "../../DB/Models/log.Models.js";

  
 export const insertBook =async (bodyData) => {

    const result = await BooksCollection.insertOne(bodyData)

    return result;
    
  }

export const insertManyBooks =async (bodyData) => {

  const result = await BooksCollection.insertMany(bodyData)

  return result;
  
}  
export const updateBook= async (titleName) => {
       
       const result = await BooksCollection.updateOne({title:titleName},{$set:{year:2022}})

       return result;
  
}

export const findBytitle =async (titleName) => {

       const find = await BooksCollection.findOne({title:titleName})

       if (find){
        return find
       }
       else{
        throw new Error("not founded book")
       }
  
}

export const findByRange = async (from,to) => {

      const result = await BooksCollection.find({year: {$gte:parseInt(from),$lte:parseInt(to)}}).toArray()

      if(result.length>0){
        return result
      }
      else{
        throw new Error("not founded books")
      }
  
}

export const findBygenres= async (genre) => {

    const find = await BooksCollection.find({genres:genre}).toArray()
    if(find.length>0){
        return find
      }
      else{
        throw new Error("not founded books with this genres")
      }
}

export const skipLimitSortService= async () => {

  const result = await BooksCollection.find()
  .sort({ year: -1 })
  .skip(2)
  .limit(3)
  .toArray();
  if(result.length>0){
    return result
  }
  else{
    throw new Error("not founded books")
  }
}

export const searchTypeInit= async () => {

  const result = await BooksCollection.find({year:{$type:"int"}}).toArray()
    return result
 
}

export const excludeGenresService = async () => {
   
    const result= await BooksCollection.find({
        genres: { $nin: ["Horror", "Science Fiction"] }
    }).toArray();
    return result
};

export const deleteByYear =async (yearIn) => {

  const year = parseInt(yearIn, 10);
  if (Number.isNaN(year)) {
    throw new Error("Invalid or missing year");
  }
  const result = await BooksCollection.deleteMany({ year: { $lt: year } });
  return result;
  
}
export const aggregate1Service = async () => {
   
    return await BooksCollection.aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $sort: { year: -1 } }
    ]).toArray();
};
export const aggregate2Service =async () => {

  return await BooksCollection.aggregate([
    {$match:{year:{$gt : 2000}}},
    {$project:{year:1,title:1,author:1,_id:0}}

  ]).toArray()
  
}
export const aggregate3Service = async () => {
  return await BooksCollection.aggregate([
    { $unwind: "$genres" },
    {$project:{title:1,year:1,_id:0}}
  ]).toArray();
};



export const aggregate4Service = async () => {

    const result = await LogCollection.aggregate([
        {
            $lookup: {
                from: "books",           
                localField: "book_id",   
                foreignField: "_id",     
                as: "book_details"       
            }
        },
        {
            $project: {
                _id: 0,  
                action:1  ,           
                "book_details.title": 1,
                "book_details.author": 1,
                "book_details.year": 1   
            }
        }
    ]).toArray();
    
    return result;
};



