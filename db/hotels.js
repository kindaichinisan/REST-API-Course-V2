/**
 * All database operations related to the vacations collection will reside in this file
 */
var model = require('../models/hotels')
var settings = require('../db/settings')


// CREATE multiple vacation packages
exports.saveMany = function (rows, callback) {
    model.Hotels.insertMany(rows)
        .then(docs => callback(null, docs))
        .catch(err => callback(err))

}


// RETRIEVE hotels packages based on criteria & fields
// https://docs.mongodb.com/manual/reference/method/db.collection.find/#find-projection
// options = {
//    fields: {/** Projection **/}
// }
exports.select = function (criteria,options, callback) {
    model.Hotels.find(criteria)
        .select(options.fields)
        .then(data => callback(null, data))
        .catch(err => callback(err))
}