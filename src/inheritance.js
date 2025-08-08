var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// tinh ke thua
var Animal = /** @class */ (function () {
    function Animal(name) {
        this.name = name;
    }
    Animal.prototype.sound = function () {
        console.log("tieng keu ".concat(this.name));
    };
    return Animal;
}());
var Meow = /** @class */ (function (_super) {
    __extends(Meow, _super);
    function Meow() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Meow.prototype.soung = function () {
        console.log("Tieng keu cua ".concat(this.name));
    };
    return Meow;
}(Animal));
var meow1 = new Meow("meo");
console.log(meow1.sound());
