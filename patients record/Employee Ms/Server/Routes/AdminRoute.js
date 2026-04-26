import express from 'express';
import con from '../utils/db.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import multer from 'multer';
import {extname } from 'path';

const router=express.Router();
router.post('/adminlogin',(req,res)=>{
   const sql="SELECT * from admin Where email = ? and password = ?"
   con.query(sql,[req.body.email,req.body.password],(err,result)=>{
    if(err) return res.json({loginStatus: false, Error : "Query error"});
    if(result.length>0){
        const email=result[0].email;
        const token=jwt.sign({role: "admin", email : email, id : result[0].id},"jwt_secret_key",{expiresIn: '30d'});
        res.cookie('token',token)
        return res.json({loginStatus: true});
    }
    else{
        return res.json({loginStatus: false, Error : "wrong email or password"});
    }
   });
});


router.get('/category',(req,res)=>{
    const sql="SELECT * FROM category";
    con.query(sql,(err,result)=>{
        if(err) return res.json({Status: false, Error : "Query error"})
        return res.json({Status : true, Result: result})
});
});

router.post('/add_category', (req, res) => {
    const sql = "INSERT INTO category (`name`) VALUES (?)";
    con.query(sql, [req.body.category], (err, result) => {
        if (err) {
            return res.json({ Status: false, Error: "Check whether name is unique and not null" });
        }
        return res.json({ Status: true });
    });
});

//image upload

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'Public/Images')
    },
    filename:(req,file,cb)=>{
        cb(null, file.fieldname + "_" + Date.now() + extname(file.originalname));
    }
})

const upload=multer({
    storage : storage
})

router.post('/add_employee', upload.single('image'), (req, res) => {
    const sql = `INSERT INTO employee (name, email, password, salary, address, image, category_id)
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;

    bcrypt.hash(req.body.password, 10, (err, hash) => {
        if (err) {
            console.log("hashing error");
            return res.json({ Status: false, Error: "Hashing Error" });
        }

        const values = [
            req.body.name,
            req.body.email,
            hash,
            req.body.salary,
            req.body.address,
            req.file.filename,
            req.body.category_id
        ];

        con.query(sql, values, (err, result) => {
            if (err) {
                return res.json({ Status: false, Error: "Query Error" });
            }
            else{
                console.log("user added Successfully");
                return res.json({ Status: true });
            }
            
        });
    });
});

router.get('/employee',(req,res)=>{
    const sql="SELECT * FROM employee";
    con.query(sql,(err,result)=>{
        if(err) return res.json({Status: false, Error : "Query error"})
        return res.json({Status : true, Result: result})
});
});

router.get('/employee/:id',(req,res)=>{
    const id=req.params.id;
    const sql="SELECT * FROM employee WHERE id = ?";
    con.query(sql,[id],(err,result)=>{
        if(err) return res.json({Status: false, Error : "error while editing"})
        return res.json({Status : true, Result: result})
})
})


router.put('/edit_employee/:id', (req, res) => {
    const id = req.params.id;
    const sql = `UPDATE employee SET name=?, email=?, salary=?, address=?, category_id=? WHERE id=?`;
    const values = [
        req.body.name,
        req.body.email,
        req.body.salary,
        req.body.address,
        req.body.category_id
    ];

    con.query(sql, [...values, id], (err, result) => {
        if (err) {
            return res.json({ Status: false, Error: "Error after editing: " + err });
        }
        return res.json({ Status: true, Result: result });
    });
});

router.delete('/delete_employee/:id',(req,res)=>{
    const id=req.params.id;
    const sql=`DELETE FROM employee WHERE id=?`;
    con.query(sql,[id],(err,result)=>{
        if(err)return res.json({Status:false, Error: "Error in deleting"+err});
        res.json({Status:true, Result: result});
});
});

router.get('/admin_count',(req,res)=>{
    const sql="select  count(id) as admin from admin";
    con.query(sql,(err,result)=>{
        if(err)return res.json({Status:false, Error: "Error in finding adminCount"+err});
        res.json({Status:true, Result: result});
});
});

router.get('/employee_count',(req,res)=>{
    const sql="select  count(id) as employee from employee";
    con.query(sql,(err,result)=>{
        if(err)return res.json({Status:false, Error: "Error in finding employeeCount"+err});
        res.json({Status:true, Result: result});
});
});

router.get('/salary_count',(req,res)=>{
    const sql="select count(salary) as salaryOFEmp from employee";
    con.query(sql,(err,result)=>{
        if(err)return res.json({Status:false, Error: "Error in finding salarySum"+err});
        res.json({Status:true, Result: result});
});
});

router.get('/admin_records',(req,res)=>{
        const sql="select * from admin";
        con.query(sql,(err,result)=>{
            if(err)return res.json({Status:false, Error: "Error in finding adminrecords"+err});
            res.json({Status:true, Result: result});
    });

});

router.get('/logout',(req,res)=>{
    res.clearCookie('token')
    return res.json({Status : true})
})

export {router as adminRouter};