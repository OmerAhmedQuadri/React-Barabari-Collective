
// // creating a new date obj with current date/time
// const date1 = new Date()
// console.log(date1)

// // creating a new date object with given/specific date
// const date2 = new Date('2026-02-16')
// console.log(date2)


function isValidDate(dateString) {
    const date = new Date(dateString)

    // console.log(date)
    // console.log(date.getTime())

    console.log(!(isNaN(date.getTime())))

    // // checks if date is valid format or not
    if(isNaN(date.getTime())){
        console.log('Date in invalid')
        return false
    } else {
        console.log('Date is valid')
    }

    // // check if date belogs to the past
    // console.log('Epoch time for given date:')
    // console.log(date.getTime())
    // console.log('Current epoch time:')
    // console.log(Date.now())
    if( date.getTime() <= Date.now() ){
        console.log('Please enter a date from future')
        return false
    } else {
        console.log('date is in future')
    }

    // // check if date is in immediate 30 mins in future
    const validFutureDate = Date.now() + (30 * 60 * 1000)
    if ( date.getTime() < validFutureDate ) {
        console.log('Please enter a date which is further in future')
        return false
    } else {
        console.log('Date is in more than 30 mins of future')
    }

    return true

}


// isValidDate('2026-12-29T15:20:52.178Z')


// /**
//  * Date is only valid if 
//  * - it is in valid YYYY-MM-DD format
//  * - if is not in the past
//  * - if it is not in immediate 30min of future
//  * 
//  */