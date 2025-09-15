const {group} = require("../models/Group");

const createGroup = async (req, res) => {
    try{
        await group.create(req.body);
        res.json(group);
    }catch(err){
        res.status(500).json({error});
    }
}

module.exports = {createGroup};