
module.exports = {
  routes: [
    { method: "GET", path: "/user-resumes", handler: "user-resume.find" },
    { method: "GET", path: "/user-resumes/:id", handler: "user-resume.findOne" },
    { method: "POST", path: "/user-resumes", handler: "user-resume.create" },
    { method: "PUT", path: "/user-resumes/:id", handler: "user-resume.update" },
    { method: "DELETE", path: "/user-resumes/:id", handler: "user-resume.delete" }
  ]
};
