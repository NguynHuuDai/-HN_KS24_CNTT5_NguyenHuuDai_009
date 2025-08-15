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
var Course = /** @class */ (function () {
    function Course(courseId, courseName, price, duration) {
        this.courseId = courseId;
        this.courseName = courseName;
        this.price = price;
        this.duration = duration;
        this.students = 0;
    }
    Course.prototype.displayCourse = function () {
        return "M\u00E3: ".concat(this.courseId, ", T\u00EAn: ").concat(this.courseName, ", Gi\u00E1: ").concat(this.price, ", Th\u1EDDi gian: ").concat(this.duration, "h, SV: ").concat(this.students);
    };
    return Course;
}());
var FreeCourse = /** @class */ (function (_super) {
    __extends(FreeCourse, _super);
    function FreeCourse(courseId, courseName, duration) {
        return _super.call(this, courseId, courseName, 0, duration) || this;
    }
    FreeCourse.prototype.getCertificate = function () {
        return "Khóa miễn phí không có chứng chỉ";
    };
    FreeCourse.prototype.getRefundPolicy = function () {
        return "Không có chính sách hoàn tiền";
    };
    return FreeCourse;
}(Course));
var PaidCourse = /** @class */ (function (_super) {
    __extends(PaidCourse, _super);
    function PaidCourse(courseId, courseName, price, duration) {
        return _super.call(this, courseId, courseName, price, duration) || this;
    }
    PaidCourse.prototype.getCertificate = function () {
        return "Ch\u1EE9ng ch\u1EC9 ho\u00E0n th\u00E0nh kh\u00F3a h\u1ECDc ".concat(this.courseName);
    };
    PaidCourse.prototype.getRefundPolicy = function () {
        return "Hoàn tiền nếu thời gian học dưới 2 giờ";
    };
    return PaidCourse;
}(Course));
var Discount = /** @class */ (function () {
    function Discount(code, value) {
        this.code = code;
        this.value = value;
    }
    return Discount;
}());
var User = /** @class */ (function () {
    function User(id, name, email, phone) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.purchasedCourses = [];
        this.discounts = [];
    }
    User.prototype.getDetails = function () {
        return "ID: ".concat(this.id, ", Name: ").concat(this.name, ", Email: ").concat(this.email, ", Phone: ").concat(this.phone, ", Courses: ").concat(this.purchasedCourses.join(","), ", Discounts: ").concat(this.discounts.join(","));
    };
    return User;
}());
var CourseManager = /** @class */ (function () {
    function CourseManager() {
        this.courses = [];
        this.users = [];
        this.discounts = [];
    }
    CourseManager.prototype.addCourse = function (type, name, price, duration) {
        var id = "C" + (this.courses.length + 1);
        if (type === "free") {
            this.courses.push(new FreeCourse(id, name, duration));
        }
        else {
            this.courses.push(new PaidCourse(id, name, price, duration));
        }
        console.log("Đã thêm khóa học");
    };
    CourseManager.prototype.createUser = function (name, email, phone) {
        var id = "U" + (this.users.length + 1);
        this.users.push(new User(id, name, email, phone));
        console.log("Đã thêm người dùng");
    };
    CourseManager.prototype.createNewDiscount = function (code, value) {
        this.discounts.push(new Discount(code, value));
        console.log("Đã thêm mã giảm giá");
    };
    CourseManager.prototype.handleBuyCourse = function (userId, courseId) {
        var _this = this;
        var user = this.users.find(function (u) { return u.id === userId; });
        var course = this.courses.find(function (c) { return c.courseId === courseId; });
        if (!user || !course)
            return "Người dùng hoặc khóa học không tồn tại";
        var finalPrice = course.price;
        if (user.discounts.length > 0) {
            var best_1 = 0;
            var bestCode_1 = "";
            user.discounts.forEach(function (code) {
                var d = _this.discounts.find(function (x) { return x.code === code; });
                if (d && d.value > best_1) {
                    best_1 = d.value;
                    bestCode_1 = code;
                }
            });
            finalPrice = course.price - best_1;
            user.discounts = user.discounts.filter(function (c) { return c !== bestCode_1; });
        }
        user.purchasedCourses.push(course.courseId);
        course.students++;
        return "Mua th\u00E0nh c\u00F4ng, gi\u00E1 thanh to\u00E1n: ".concat(finalPrice);
    };
    CourseManager.prototype.handleRefundCourse = function (userId, courseId) {
        var user = this.users.find(function (u) { return u.id === userId; });
        var course = this.courses.find(function (c) { return c.courseId === courseId; });
        if (!user || !course)
            return "Không tìm thấy người dùng hoặc khóa học";
        if (!user.purchasedCourses.includes(courseId))
            return "Người dùng chưa mua khóa này";
        var policy = course.getRefundPolicy();
        user.purchasedCourses = user.purchasedCourses.filter(function (c) { return c !== courseId; });
        if (course.students > 0)
            course.students--;
        return "Ho\u00E0n ti\u1EC1n: ".concat(policy);
    };
    return CourseManager;
}());
var manager = new CourseManager();
var choice;
do {
    printMenu();
    choice = prompt("Lựa chọn của bạn: ");
    switch (choice) {
        case '1':
            manager.createUser(prompt("Tên: "), prompt("Email: "), prompt("Phone: "));
            break;
        case '2':
            var type = prompt("Loại (free/paid): ");
            var name_1 = prompt("Tên khóa: ");
            var price = type === "paid" ? Number(prompt("Giá: ")) : 0;
            var duration = Number(prompt("Thời lượng: "));
            manager.addCourse(type, name_1, price, duration);
            break;
        case '3':
            manager.createNewDiscount(prompt("Mã: "), Number(prompt("Giá trị giảm: ")));
            break;
        case '4':
            console.log(manager.handleBuyCourse(prompt("ID user: "), prompt("ID course: ")));
            break;
        case '5':
            console.log(manager.handleRefundCourse(prompt("ID user: "), prompt("ID course: ")));
            break;
        case '6':
            break;
        case '7':
            break;
        case '8':
            break;
        case '9':
            break;
        case '10':
            break;
        case '11':
            break;
        case '12':
            console.log("Thoát...");
            break;
        default:
            console.log("Lựa chọn không hợp lệ");
            break;
    }
} while (choice !== "12");
function printMenu() {
    console.log("\n1. Th\u00EAm ng\u01B0\u1EDDi d\u00F9ng\n2. Th\u00EAm kh\u00F3a h\u1ECDc\n3. Th\u00EAm m\u00E3 gi\u1EA3m gi\u00E1\n4. Mua kh\u00F3a h\u1ECDc\n5. Ho\u00E0n ti\u1EC1n kh\u00F3a h\u1ECDc\n6.Hi\u1EC3n th\u1ECB danh s\u00E1ch kh\u00F3a h\u1ECDc \n7.Hi\u1EC3n th\u1ECB th\u00F4ng tin ng\u01B0\u1EDDi d\u00F9ng \n8.T\u00EDnh t\u1ED5ng doanh thu t\u1EEB c\u00E1c kh\u00F3a h\u1ECDc \u0111\u00E3 b\u00E1n \n9.T\u1EB7ng m\u00E3 gi\u1EA3m gi\u00E1 cho ng\u01B0\u1EDDi d\u00F9ng \n10.Hi\u1EC3n th\u1ECB to\u00E0n b\u1ED9 ch\u1EE9ng ch\u1EC9 c\u1EE7a ng\u01B0\u1EDDi d\u00F9ng \n11.Hi\u1EC3n th\u1ECB ch\u00EDnh s\u00E1ch ho\u00E0n ti\u1EC1n \n12. Tho\u00E1t\n    ");
}
