require('dotenv').config();//הפעת הפונקציה שמשלבת את משתני הסביבה מתוך הקובץ dotenv
const express=require('express');// חיבור לספריית אקספרס שמאפשרת ניהול שרתי אינטרנט
const app=express();// יצירת אפליקציה חדשה באמצעות אקספרס
const productRouter=require('./api/v1/routes/products');// ייבוא הראוטר לניהול ניתובים עבור היישות מוצר
const morgan=require('morgan');
const mongoose=require('mongoose');//קישור לספריית מונגוס
// const orderRouter=require('./api/v1/routes/order');// ייבוא הראוטר לניהול ניתובים עבור היישות הזמנה
// const morgan=require('morgan');// חיבור לספריית מורגן לניטור בקשות HTTP
// const ipFilter=require('./api/v1/middlewares/ipFilter');// ייבוא middleware לסינון כתובות IP
app.use(morgan('dev'));
app.use(express.json());//הוספת שכבה לטיפול בבקשות עם גוף בקידוד של ג'ייסון
app.use(express.urlencoded());//הוספת שכבה לטיפול בבקשות עם גוף בקשה בקידוד של יואראל אנקודד
const mongoUser=process.env.MONGO_USER;
const mongoPass=process.env.MONGO_PASS;
const mongoServer=process.env.MONGO_SERVER;
//connection string - מחרוזת התחברות
const mongoConnstr=`mongodb+srv://${mongoUser}:${mongoPass}@${mongoServer}/?appName=Ecomm`;
console.log(mongoConnstr);
//פתיחת חיבור לבסיס הנתונים
mongoose.connect(mongoConnstr).then((stat)=>{
console.log("Connected to MongoDB");
});
// ניצור סכימה-שזה מבנה עבור מוצר
const productSchema=new mongoose.Schema({
    pid:Number,
    price:Number,
    pname:String
});

//כעת ניצור מודל עבור מוצר- שזה החיבור של הסכימה יחד עם הטבלה בבסיס הנתונים
//הפונקציה מקבלת שני פרמטרים,הראשון שם הטבלה בבסיס הנתונים והשני את הסכימה(תבנית) איתה נעבוד מול הטבלה בבסיס הנתונים
const Product=mongoose.model('products',productSchema);
//הוספת מוצר חדש
// Product.insertOne({pid:7,price:10,pname:"Milk"});
//מחיקת מוצר
// Product.deleteOne({pid:8}).then((count)=>{
//     console.log('product deleted');
// });
//מבצעים חיפוש של כל המוצרים בטבלת מוצרים ומדפיסים אותם
Product.find().then((data)=>{
    console.log(data);
});

// app.use(ipFilter);// רישום הmiddleware באפליקציה

// middleware- שכבת ביניים או שכבת תיווך
// const secure=(req,res,next)=>{
//     console.log(`I am secure middleware ${req.method}`);
//     next();// קריאה לפונקציית הnext כדי להמשיך לשכבת הmiddleware הבאה או לנתיב המבוקש
//     //res.status(401).json({msg:`You are not authorized   `});

// };
// app.use(secure);// רישום הmiddleware באפליקציה



// const logger=(req,res,next)=>{


// };
// app.use(logger);// רישום הmiddleware באפליקציה
//
//
// רישום הראוטרים באפליקציה


app.use('/product',productRouter);// רישום הראוטר באפליקציה תחת הנתיב /product
// app.use('/order',orderRouter);// רישום הראוטר באפליקציה תחת הנתיב /order

// // הגדרנו שכבה אחרונה שתשמש עבור בהודעת 404 לא נמצא
// app.use((req,res)=>{
//     res.status(404).json({msg:`Path not found`});
// });
// // http://localhost:5050/product

module.exports=app;// ייצוא האפליקציה החוצה לשימוש בקבצים אחרים