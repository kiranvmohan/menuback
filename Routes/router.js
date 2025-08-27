const express = require("express");
const router = express.Router();
const Menu = require("../menuSchema/menuSchema");
const Item = require("../menuSchema/itemSchema")






router.post("/menus",async(req,res)=>{
    try {
    const {name,description,parentId}=req.body;
    const menu = new Menu({name,description,parentId});
    await menu.save();
    res.status(201).json(menu)
        
    } catch (error) {
        res.status(500).json({error:error.message})
        
    }
});

router.get("/menus", async (req, res) => {
  try {
    const menus = await Menu.find().lean();
    const items = await Item.find().lean();

    
    const menuMap = {};
    menus.forEach(menu => {
      menuMap[menu._id] = { ...menu, subMenus: [], items: [] };
    });


    items.forEach(item => {
      if (menuMap[item.menuId]) {
        menuMap[item.menuId].items.push(item);
      }
    });

    
    const rootMenus = [];
    menus.forEach(menu => {
      if (menu.parentId) {
        if (menuMap[menu.parentId]) {
          menuMap[menu.parentId].subMenus.push(menuMap[menu._id]);
        }
      } else {
        rootMenus.push(menuMap[menu._id]);
      }
    });

    res.json(rootMenus);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});




router.post("/items",async(req,res)=>{
    try {
        const {name,description,menuId}= req.body;
        const item = new Item({name,description,menuId});
        await item.save();

        res.json(item);
        
    } catch (error) {
        
        res.status(500).json({error:error.message});
    }
})


router.get("/menus/:id/items",async(req,res)=>{
    try {
        
        const items = await Item.find({menuId:req.params.id});
        res.json(items);
           

                         
        }
        
     catch (error) {
        res.status(500).json({error:error.message})
        
    }
});


module.exports = router;


