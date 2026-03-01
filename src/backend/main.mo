import Map "mo:core/Map";
import Set "mo:core/Set";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Text "mo:core/Text";

actor {
  // Types
  type Status = {
    #Present;
    #Absent;
    #Late;
  };
  type Role = {
    #Admin;
    #Faculty;
    #Student;
  };

  module Role {
    public func toInt(role : Role) : Int {
      switch (role) {
        case (#Admin) { 0 };
        case (#Faculty) { 1 };
        case (#Student) { 2 };
      };
    };
    public func compare(role1 : Role, role2 : Role) : Order.Order {
      Int.compare(Role.toInt(role1), Role.toInt(role2));
    };
  };

  type User = {
    id : Principal;
    name : Text;
    email : Text;
    password : Text;
    role : Role;
  };

  module User {
    public func compare(user1 : User, user2 : User) : Order.Order {
      Text.compare(user1.email, user2.email);
    };
  };

  type Profile = {
    id : Principal;
    userId : Principal;
    rollNumber : Nat;
    department : Text;
    year : Nat;
    phone : Text;
    address : Text;
    enrollmentDate : Int;
    status : Bool;
  };

  module Profile {
    public func compare(profile1 : Profile, profile2 : Profile) : Order.Order {
      Text.compare(profile1.userId.toText(), profile2.userId.toText());
    };
    public func compareByYear(profile1 : Profile, profile2 : Profile) : Order.Order {
      Int.compare(profile1.year, profile2.year);
    };
    public func compareByStatus(profile1 : Profile, profile2 : Profile) : Order.Order {
      if (profile1.status == profile2.status) { #equal } else if (not profile1.status) {
        #greater;
      } else { #less };
    };
  };

  type Faculty = {
    id : Principal;
    userId : Principal;
    teachingSubjects : [Text];
    department : Text;
    designation : Text;
    phone : Text;
    joinDate : Int;
    status : Bool;
  };

  module Faculty {
    public func compare(faculty1 : Faculty, faculty2 : Faculty) : Order.Order {
      Text.compare(faculty1.userId.toText(), faculty2.userId.toText());
    };
    public func compareByDepartment(faculty1 : Faculty, faculty2 : Faculty) : Order.Order {
      Text.compare(faculty1.department, faculty2.department);
    };
  };

  type Course = {
    id : Principal;
    title : Text;
    code : Text;
    department : Text;
    credits : Nat;
    facultyId : Principal;
    semester : Nat;
    maxStudents : ?Nat;
    enrolledCount : Nat;
  };

  module Course {
    public func compare(course1 : Course, course2 : Course) : Order.Order {
      Text.compare(course1.code, course2.code);
    };
    public func compareByEnrolledCount(course1 : Course, course2 : Course) : Order.Order {
      Int.compare(course1.enrolledCount, course2.enrolledCount);
    };
  };

  type Attendance = {
    studentId : Principal;
    courseId : Principal;
    date : Int;
    markedBy : Principal;
    status : Status;
  };

  module Attendance {
    public func compare(attendance1 : Attendance, attendance2 : Attendance) : Order.Order {
      Int.compare(attendance1.date, attendance2.date);
    };
  };

  // Persistent maps
  let usersMap = Map.empty<Principal, User>();
  let profilesMap = Map.empty<Principal, Profile>();
  let facultyMap = Map.empty<Principal, Faculty>();
  let coursesMap = Map.empty<Principal, Course>();
  let attendanceMap = Map.empty<Int, Attendance>();

  // Registration function: single function called with "RegisterStudent" or "RegisterFaculty" button
  public shared ({ caller }) func register(id : Principal, name : Text, email : Text, password : Text, role : Role) : async () {
    if (usersMap.containsKey(id)) { Runtime.trap("User is already registered.") };
    switch (usersMap.values().toArray().find(func(user) { user.email == email })) {
      case (?_user) { Runtime.trap("This email address is already registered") };
      case (null) {};
    };

    let user : User = {
      id;
      name;
      email;
      password;
      role;
    };
    usersMap.add(id, user);
  };

  public shared ({ caller }) func signIn(email : Text, password : Text) : async User {
    switch (usersMap.values().toArray().find(func(user) { user.email == email and user.password == password })) {
      case (null) { Runtime.trap("Login failed. Please check your credentials.") };
      case (?user) { user };
    };
  };

  // Student-Persistent
  public shared ({ caller }) func createStudentProfile(userId : Principal, rollNumber : Nat, department : Text, year : Nat, phone : Text, address : Text, enrollmentDate : Int) : async () {
    if (profilesMap.containsKey(userId)) { Runtime.trap("Profile already exists for this user.") };
    let profile : Profile = {
      id = caller;
      userId;
      rollNumber;
      department;
      year;
      phone;
      address;
      enrollmentDate;
      status = true;
    };
    profilesMap.add(userId, profile);
  };

  public query ({ caller }) func getStudentProfilesByYear(year : Nat) : async [Profile] {
    profilesMap.values().toArray().filter(func(profile) { profile.year == year });
  };

  // Faculty-Persistent
  public shared ({ caller }) func createFacultyProfile(id : Principal, userId : Principal, teachingSubjects : [Text], department : Text, designation : Text, phone : Text, joinDate : Int) : async () {
    if (facultyMap.containsKey(userId)) { Runtime.trap("Profile already exists for this user.") };
    let faculty : Faculty = {
      id;
      userId;
      teachingSubjects;
      department;
      designation;
      phone;
      joinDate;
      status = true;
    };
    facultyMap.add(userId, faculty);
  };

  public query ({ caller }) func getFacultyByDepartment(department : Text) : async [Faculty] {
    facultyMap.values().toArray().filter(func(faculty) { faculty.department == department });
  };

  // Course-Persistent
  public shared ({ caller }) func createCourse(id : Principal, title : Text, code : Text, department : Text, credits : Nat, facultyId : Principal, semester : Nat, maxStudents : ?Nat) : async () {
    if (coursesMap.containsKey(id)) { Runtime.trap("Course already exists for this user.") };
    let course : Course = {
      id;
      title;
      code;
      department;
      credits;
      facultyId;
      semester;
      maxStudents;
      enrolledCount = 0;
    };
    coursesMap.add(id, course);
  };

  public query ({ caller }) func getCoursesForUser() : async [Course] {
    let user = getUserFromPrincipal(caller);
    if (user.role == #Student) {
      return coursesMap.values().toArray().filter(func(course) { course.semester == 1 });
    };
    if (user.role == #Faculty) {
      return coursesMap.values().toArray().filter(func(course) { course.facultyId == caller });
    };
    coursesMap.values().toArray();
  };

  // Attendance-Persistent
  public shared ({ caller }) func markAttendance(studentId : Principal, courseId : Principal, status : Status) : async () {
    let attendance : Attendance = {
      studentId;
      courseId;
      date = Time.now();
      markedBy = caller;
      status;
    };
    attendanceMap.add(Time.now(), attendance);
  };

  // Private helper functions
  func getUserFromPrincipal(principal : Principal) : User {
    switch (usersMap.get(principal)) {
      case (null) { Runtime.trap("Could not find user") };
      case (?user) { user };
    };
  };
  func containsDuplicates(array : [Principal]) : Bool {
    let set = Set.empty<Principal>();
    for (element in array.values()) {
      switch (set.contains(element)) {
        case (true) { return true };
        case (false) { set.add(element) };
      };
    };
    false;
  };
};
