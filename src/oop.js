var Person = /** @class */ (function () {
    function Person(value_fullName, age) {
        this.fullName = value_fullName;
        this.age = age;
    }
    Person.prototype.getInfor = function () {
        return "".concat(this.fullName, " hien tai ").concat(this.age, " tuoi");
        ;
    };
    Person.prototype.setName = function (new_name) {
        this.fullName = new_name;
    };
    return Person;
}());
var sv1 = new Person("Do Thao Minh", 19);
console.log("sv1", sv1.fullName, sv1.age);
