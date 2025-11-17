function companyInfo() {
    comName = "copyRight solutions PAT.co.,ltd";
    return comName;
}
const companyInfo2 =() => {
    comName = "copyRight solutions PAT.co.,ltd";
    return comName;
}

function devName(name) {
    return console.log(`Developer by: {name}`);
}
const currentDate =() => {
    let date = new Date();
    return date.getHours() + " : " + date.getMinutes() + " : " + date.getSeconds();
}
const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
module.exports.companyInfo = companyInfo;
module.exports.devName = devName;
module.exports.companyInfo2 = companyInfo2;
module.exports.currentDate = currentDate;
module.exports.formatNumber = formatNumber;