abstract class Course {
    courseId: string;
    courseName: string;
    price: number;
    duration: number;
    students: number;

    constructor(courseId: string, courseName: string, price: number, duration: number) {
        this.courseId = courseId;
        this.courseName = courseName;
        this.price = price;
        this.duration = duration;
        this.students = 0;
    }

    displayCourse(): string {
        return `Mã: ${this.courseId}, Tên: ${this.courseName}, Giá: ${this.price}, Thời gian: ${this.duration}h, SV: ${this.students}`;
    }

    abstract getCertificate(): string;
    abstract getRefundPolicy(): string;
}

class FreeCourse extends Course {
    constructor(courseId: string, courseName: string, duration: number) {
        super(courseId, courseName, 0, duration);
    }
    getCertificate(): string {
        return "Khóa miễn phí không có chứng chỉ";
    }
    getRefundPolicy(): string {
        return "Không có chính sách hoàn tiền";
    }
}

class PaidCourse extends Course {
    constructor(courseId: string, courseName: string, price: number, duration: number) {
        super(courseId, courseName, price, duration);
    }
    getCertificate(): string {
        return `Chứng chỉ hoàn thành khóa học ${this.courseName}`;
    }
    getRefundPolicy(): string {
        return "Hoàn tiền nếu thời gian học dưới 2 giờ";
    }
}

class Discount {
    code: string;
    value: number;
    constructor(code: string, value: number) {
        this.code = code;
        this.value = value;
    }
}

class User {
    id: string;
    name: string;
    email: string;
    phone: string;
    purchasedCourses: string[];
    discounts: string[];
    constructor(id: string, name: string, email: string, phone: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.purchasedCourses = [];
        this.discounts = [];
    }
    getDetails(): string {
        return `ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Phone: ${this.phone}, Courses: ${this.purchasedCourses.join(",")}, Discounts: ${this.discounts.join(",")}`;
    }
}

class CourseManager {
    courses: Course[] = [];
    users: User[] = [];
    discounts: Discount[] = [];

    addCourse(type: "free" | "paid", name: string, price: number, duration: number): void {
        const id = "C" + (this.courses.length + 1);
        if (type === "free") {
            this.courses.push(new FreeCourse(id, name, duration));
        } else {
            this.courses.push(new PaidCourse(id, name, price, duration));
        }
        console.log("Đã thêm khóa học");
    }

    createUser(name: string, email: string, phone: string): void {
        const id = "U" + (this.users.length + 1);
        this.users.push(new User(id, name, email, phone));
        console.log("Đã thêm người dùng");
    }

    createNewDiscount(code: string, value: number): void {
        this.discounts.push(new Discount(code, value));
        console.log("Đã thêm mã giảm giá");
    }

    handleBuyCourse(userId: string, courseId: string): string {
        const user = this.users.find(u => u.id === userId);
        const course = this.courses.find(c => c.courseId === courseId);
        if (!user || !course) return "Người dùng hoặc khóa học không tồn tại";
        let finalPrice = course.price;
        if (user.discounts.length > 0) {
            let best = 0;
            let bestCode = "";
            user.discounts.forEach(code => {
                const d = this.discounts.find(x => x.code === code);
                if (d && d.value > best) {
                    best = d.value;
                    bestCode = code;
                }
            });
            finalPrice = course.price - best;
            user.discounts = user.discounts.filter(c => c !== bestCode);
        }
        user.purchasedCourses.push(course.courseId);
        course.students++;
        return `Mua thành công, giá thanh toán: ${finalPrice}`;
    }

    handleRefundCourse(userId: string, courseId: string): string {
        const user = this.users.find(u => u.id === userId);
        const course = this.courses.find(c => c.courseId === courseId);
        if (!user || !course) return "Không tìm thấy người dùng hoặc khóa học";
        if (!user.purchasedCourses.includes(courseId)) return "Người dùng chưa mua khóa này";
        const policy = course.getRefundPolicy();
        user.purchasedCourses = user.purchasedCourses.filter(c => c !== courseId);
        if (course.students > 0) course.students--;
        return `Hoàn tiền: ${policy}`;
    }
}

const manager = new CourseManager();
let choice: string | null;
do {
    printMenu();
    choice = prompt("Lựa chọn của bạn: ");
    switch (choice) {
        case '1':
            manager.createUser(prompt("Tên: ")!, prompt("Email: ")!, prompt("Phone: ")!);
            break;
        case '2':
            const type = prompt("Loại (free/paid): ") as "free" | "paid";
            const name = prompt("Tên khóa: ")!;
            const price = type === "paid" ? Number(prompt("Giá: ")) : 0;
            const duration = Number(prompt("Thời lượng: "));
            manager.addCourse(type, name, price, duration);
            break;
        case '3':
            manager.createNewDiscount(prompt("Mã: ")!, Number(prompt("Giá trị giảm: ")));
            break;
        case '4':
            console.log(manager.handleBuyCourse(prompt("ID user: ")!, prompt("ID course: ")!));
            break;
        case '5':
            console.log(manager.handleRefundCourse(prompt("ID user: ")!, prompt("ID course: ")!));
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
    console.log(`
1. Thêm người dùng
2. Thêm khóa học
3. Thêm mã giảm giá
4. Mua khóa học
5. Hoàn tiền khóa học
6.Hiển thị danh sách khóa học 
7.Hiển thị thông tin người dùng 
8.Tính tổng doanh thu từ các khóa học đã bán 
9.Tặng mã giảm giá cho người dùng 
10.Hiển thị toàn bộ chứng chỉ của người dùng 
11.Hiển thị chính sách hoàn tiền 
12. Thoát
    `);
}
