const cds = require('@sap/cds');

async function FetchResult() {
    try{
        const data =  await SELECT.from('BTPPROJECT_DIVISION_NUMBERS');
        const row = data[0];

        return{
            Process: 'Division',
            FirstNumber: row.FIRSTNUMBER,
            SecondNumber: row.SECONDNUMBER,
            Result: row.QUOTIENT
        };

    }catch (error){
        return { MESSAGE: error.message};
    }
}

module.exports = {
    FetchResult
}