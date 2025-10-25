"use strict";
//function sumValue(){
//    return(1 + 2 + 3)
//}
Object.defineProperty(exports, "__esModule", { value: true });
//sumValue()
//function getUserInfo(username: string, age: number, isReferal:boolean = false){
//    return {username, age, isReferal}
//}
//const userInfo = getUserInfo("test", 20, true)
//function getResult(callbackFn: () => number){
//  const result = callbackFn()
//  console.log(result)
//}
var dilivery_status;
(function (dilivery_status) {
    dilivery_status["CREATED"] = "CREATED";
    dilivery_status["SENT"] = "SENT";
    dilivery_status["RECEIVED"] = "RECEIVED";
    dilivery_status["COMPLETED"] = "COMPLETED";
})(dilivery_status || (dilivery_status = {}));
const diliveryStatu = dilivery_status.CREATED;
function getStatusText(status) {
    if (status == dilivery_status.CREATED) {
        return "Заявка создана";
    }
    else if (status == dilivery_status.SENT) {
        return ("Заявка отправлена");
    }
    else if (status == dilivery_status.RECEIVED) {
        return ("Заявка получена");
    }
    else if (status == dilivery_status.COMPLETED) {
        return ("Заявка завершена");
    }
}
console.log(getStatusText(diliveryStatu));
//# sourceMappingURL=lesson4.js.map