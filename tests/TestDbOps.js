/**
 * Simple tests for all DB operations
 * 
 * Adds the test data to the Database = vacation Collection = vacations
 * Updated 1/1/2020
 */


// Setup the DB_URI
process.env.DB_URI = require('../db/clouddb').DB_URI

var db = require('../db/vacations')
var data = require('../data/vacations')
var mongoose = require('../db/settings').mongoose

function callDb(operation, ...args) {
    return new Promise((resolve, reject) => {
        operation(...args, (err, result) => {
            if (err) reject(err)
            else resolve(result)
        })
    })
}

async function runTests() {
    try {
        var saved = await callDb(db.save, data.SingleRow)
        console.log('Success - Save single row - %s', saved.name)

        var docs = await callDb(db.saveMany, data.MultipleRows)
        console.log('Success - Multiple rows inserted - %d', docs.length)

        var selectCriteria = {validTill: {$gt: new Date()}}
        var selected = await callDb(db.select, selectCriteria)
        console.log('Successfully selected %d documents for %s', selected.length, JSON.stringify(selectCriteria))

        var updateCriteria = {name: 'BAHAMAS1000'}
        var update = {description: 'UPDATED Desc for TESTING'}
        await callDb(db.update, updateCriteria, update)
        console.log('Successfully updated with criteria %s', JSON.stringify(updateCriteria))
    } catch (err) {
        console.log('Database test failed:', err)
        process.exitCode = 1
    } finally {
        await mongoose.disconnect()
    }
}

runTests()
