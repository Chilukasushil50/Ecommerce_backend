const make = require('./createVariant.controller');
const remove = require('./deleteVariant.controller');


module.exports ={
    create:make.makeVariant,
    deleteVariant:remove.deleteVariant
}