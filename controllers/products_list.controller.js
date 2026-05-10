const express=require("express");

const products_list=async (req,res)=>{
    try{
        console.log("products_list route");
        res.status(200).render("products_list");
    }
    catch(err){
        res.status(500).json({
            message:err.message,

        })
    }
}


module.exports=products_list;