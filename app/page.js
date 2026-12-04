"use client";
import "./page.css";
import React, { useState, useEffect } from "react";

const Page = () => {
  const [user, setUser] = useState({});
  const [list, setList] = useState([]);
  const [error, setError] = useState({});
  const [page, setPage] = useState(1);
  const [limite, setLimite] = useState(5);
  const [toggle, setToggle] = useState(false);

  const lastIndex = page * limite;
  const firstIndex = lastIndex - limite;
  const data = list.slice(firstIndex, lastIndex);
  const totalpage = Math.ceil(list.length / limite);

  const handelChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const validation = () => {
    let error = {};

    if (!user.firstname) error.firstname = "First Name is Required.";
    if (!user.lastname) error.lastname = "Last Name is Required.";
    if (!user.email) error.email = "Email is Required.";
    if (!user.password) error.password = "Password is Required.";
    if (!user.gender) error.gender = "Gender is Required.";
    if (!user.hobby) error.hobby = "Hobby is Required.";
    if (!user.course) error.course = "Course is Required.";

    setError(error);
    return Object.keys(error).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validation()) {
      let newList = [];
      if (!user.id) {
        newList = [...list, { ...user, id: Date.now() }];
      } else {
        newList = list.map((value) => (value.id == user.id ? user : value));
      }

      setList(newList);
      localStorage.setItem("users", JSON.stringify(newList));
      setUser({});
      setError({});
      setToggle(false);
    }
  };

  const handelDelete = (id) => {
    const newList = list.filter((user) => user.id != id);
    setList(newList);
    localStorage.setItem("users", JSON.stringify(newList));
  };

  const handelEdit = (id) => {
    const editData = list.find((user) => user.id == id);
    setUser(editData);
  };

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("users")) || [];
    setList(data);
  }, []);

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <>
      <div className="container">
        {/* heade start */}
        <header className="mt-3">
          <nav className="navbar navbar-expand-lg">
            <div className="container ">
              {/* title start */}
              <a className="navbar-brand title" href="#">
                <h2>
                  <i className="bi bi-people-fill"></i> User Management
                </h2>
              </a>
              {/* title end */}

              {/* btn start */}

              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon text-danger"></span>
              </button>
              {/* btn end */}

              {/* Total Users start */}
              <div
                className="collapse navbar-collapse"
                id="navbarSupportedContent"
              >
                <div className="total-users navbar-nav ms-auto mb-2 mb-lg-0">
                  <h3>{list.length}</h3>
                  <span>Total Users</span>
                </div>
              </div>
              {/* Total Users end */}
            </div>
          </nav>
        </header>
        {/* header end */}

        {/* main start */}
        <main>
          {/* form start */}
          <form onSubmit={handleSubmit} className="mt-5">
            {/* Register title start */}
            <h2 className="">
              <i className="bi bi-person-fill-add"></i> Register New User
            </h2>
            <span className="text">
              Ent<b>er your details below</b>
            </span>
            <hr />
            {/* Register title end */}

            {/* fill form start */}

            {/* row 1 start */}
            <div className="row g-3 d-flex mt-2">
              {/* firstname start */}
              <div className="col-md-6">
                <label htmlFor="firstname">
                  <i className="bi bi-person-fill"></i> First Name:{" "}
                </label>
                <br />
                <input
                  className="w-100 form-control"
                  placeholder="Enter First Name"
                  type="text"
                  onChange={handelChange}
                  value={user.firstname || ""}
                  name="firstname"
                  id="firstname"
                />
                {error.firstname && (
                  <span
                    style={{
                      color: "#e84393",
                      fontWeight: "400",
                      marginLeft: "10px",
                    }}
                  >
                    {error.firstname}
                  </span>
                )}
                <br />
                <br />
              </div>
              {/* firstname end */}

              {/* lastname start */}
              <div className="col-md-6">
                <label htmlFor="lastname">
                  <i className="bi bi-person-fill"></i> Last Name:{" "}
                </label>
                <br />
                <input
                  className="w-100 form-control"
                  placeholder="Enter Last Name"
                  type="text"
                  onChange={handelChange}
                  value={user.lastname || ""}
                  name="lastname"
                  id="lastname"
                />
                {error.lastname && (
                  <span
                    style={{
                      color: "#e84393",
                      fontWeight: "400",
                      marginLeft: "10px",
                    }}
                  >
                    {error.lastname}
                  </span>
                )}
                <br />
                <br />
              </div>
              {/* lastname end */}
            </div>
            {/* row 1 end */}

            {/* row 2 strat */}
            <div className="row g-3 d-flex">
              {/* email start */}
              <div className="col-md-6">
                <label htmlFor="email">
                  <i className="bi bi-envelope-fill"></i> Email:{" "}
                </label>
                <br />
                <input
                  className="w-100 form-control"
                  placeholder="Enter Email"
                  type="text"
                  onChange={handelChange}
                  value={user.email || ""}
                  name="email"
                  id="email"
                />
                {error.email && (
                  <span
                    style={{
                      color: "#e84393",
                      fontWeight: "400",
                      marginLeft: "10px",
                    }}
                  >
                    {error.email}
                  </span>
                )}
                <br />
                <br />
              </div>
              {/* email end */}

              {/* password start */}
              <div className="col-md-6">
                <label htmlFor="password">
                  <i className="bi bi-person-fill-lock"></i> Password:{" "}
                </label>
                <div>
                  <div className="password-box">
                    <input
                      className="w-100 form-control"
                      placeholder="Enter Password"
                      type={toggle ? "text" : "password"}
                      value={user.password || ""}
                      onChange={handelChange}
                      name="password"
                      id="password"
                    />
                    <span
                      className="span-box"
                      onClick={() => setToggle(!toggle)}
                    >
                      {toggle ? (
                        <i className="bi bi-eye-slash-fill"></i>
                      ) : (
                        <i className="bi bi-eye-fill"></i>
                      )}
                    </span>
                  </div>
                </div>

                {error.password && (
                  <span
                    style={{
                      color: "#e84393",
                      fontWeight: "400",
                      marginLeft: "10px",
                    }}
                  >
                    {error.password}
                  </span>
                )}
                <br />
                <br />
              </div>
              {/* password end */}
            </div>
            {/* row 2 end */}

            {/* row 3 start */}
            <div className="row g-3">  
              <div className="col-12 d-flex flex-column flex-md-row ">
                <div className="col-12 col-md-6 d-flex flex-column flex-md-row ">
                  {/* hobby start */}
                  <div className="col-12 col-md-8">
                    <label htmlFor="hobby" className="pe-3">
                      <i className="bi bi-postcard-heart-fill"></i> Hobby:{" "}
                    </label>
                    <br />

                    <div className="d-flex flex-md-row flex-column ">
                      <div className="d-flex flex-sm-row flex-md-column flex-lg-row flex-xl-wrap">
                        {/* Reading section start */}
                        <div className="d-flex">
                          <input
                            type="radio"
                            name="hobby"
                            id="reading"
                            value="Reading"
                            checked={user.hobby === "Reading"}
                            onChange={handelChange}
                          />
                          <label
                            htmlFor="reading"
                            className="pe-3 ps-1 fw-light fs-6"
                          >
                            {" "}
                            Reading
                          </label>
                        </div>
                        {/* Reading section end */}

                        {/* Coding section start */}
                        <div className="d-flex">
                          <input
                            type="radio"
                            name="hobby"
                            id="coding"
                            value="Coding"
                            checked={user.hobby === "Coding"}
                            onChange={handelChange}
                          />
                          <label
                            htmlFor="coding"
                            className="pe-3 ps-1 fw-light fs-6"
                          >
                            {" "}
                            Coding
                          </label>
                        </div>
                        {/* Coding section end */}

                        {/* Research section start */}
                        <div className="d-flex">
                          <input
                            type="radio"
                            name="hobby"
                            id="Registeresearch"
                            value="Research"
                            checked={user.hobby === "Research"}
                            onChange={handelChange}
                          />
                          <label
                            htmlFor="Registeresearch"
                            className="pe-3 ps-1 fw-light fs-6"
                          >
                            {" "}
                            Research
                          </label>
                        </div><br/>
                        {/* Research section end */}
                      </div>
                    </div>
                    {error.hobby && (
                      <span
                        style={{
                          color: "#e84393",
                          fontWeight: "400",
                          marginLeft: "10px",
                        }}
                      >
                        {error.hobby}
                      </span>
                    )}
                  </div><br />
                  {/* hobbt section end */}

                  {/* gender start */}
                  <div className="col-12 col-md-6 ">
                    <label htmlFor="gender" className="pe-3">
                      <i className="bi bi-gender-ambiguous"></i> Gender:{" "}
                    </label>
                    <br />

                    <div className="d-flex flex-md-row flex-column ">
                      <div className="d-flex flex-sm-row flex-md-column flex-lg-row flex-xl-wrap">
                        {/* Male section start */}
                        <div className="d-flex">
                          <input
                            type="radio"
                            name="gender"
                            id="male"
                            value="Male"
                            checked={user.gender === "Male"}
                            onChange={handelChange}
                          />
                          <label
                            htmlFor="male"
                            className="pe-3 ps-1 fw-light fs-6"
                          >
                            {" "}
                            Male
                          </label>
                        </div>
                        {/* Male section end */}

                        {/* Female section start */}
                        <div className="d-flex">
                          <input
                            type="radio"
                            name="gender"
                            id="Female"
                            value="Female"
                            checked={user.gender === "Female"}
                            onChange={handelChange}
                          />
                          <label
                            htmlFor="Female"
                            className="pe-3 ps-1 fw-light fs-6"
                          >
                            {" "}
                            Female
                          </label>
                        </div>
                        {/* Female section end */}
                      </div>
                    </div>
                    {error.gender && (
                      <span
                        style={{
                          color: "#e84393",
                          fontWeight: "400",
                          marginLeft: "10px",
                        }}
                      >
                        {error.gender}
                      </span>
                    )}
                  </div>
                  {/* gender end */}
                  <br />
                </div>

                {/* Course start */}
                <div className="col-12 col-md-6 ps-2 course">
                  <label htmlFor="course" className="pe-3">
                    <i className="bi bi-mortarboard-fill"></i> Course:{" "}
                  </label>

                  <select
                    className="w-100 form-control"
                    name="course"
                    id="course"
                    value={user.course || ""}
                    onChange={handelChange}
                  >
                    <option className="course-option" value="" disabled>
                      --Select Course--
                    </option>
                    <option className="course-option" value="Full Stack">Full Stack</option>
                    <option className="course-option" value="Back End">Back End</option>
                    <option className="course-option" value="Front End">Front End</option>
                  </select>

                  {error.course && (
                    <span
                      style={{
                        color: "#e84393",
                        fontWeight: "400",
                        marginLeft: "10px",
                      }}
                    >
                      {error.course}
                    </span>
                  )}
                  <br />
                </div><br />
                {/* Course end */}
              </div>
            </div>
            {/* row 3 end */}

            {/* fill form end */}

            {/* submit btn start */}
            <button
              type="submit"
              className="rounded-5 btn btn-outline-light fw-bolder text-dark"
            >
              {" "}
              {user.id ? "Update" : "Submit"}
            </button>
            {/* submit btn end */}
          </form>
          {/* form end */}
        </main>
        {/* main end */}

        <br />
        <br />

        <div className="data-table table-responsive bg-transparent mb-5">
          <div className="data-title mt-3 mb-4">
            <h2>
              <i className="bi bi-person-lines-fill"></i> User Data
            </h2>
          </div>

          <table className="w-100 table table-hover table-responsive mb-0 table-box">
            <thead className="">
              <tr className="table-title">
                <th>Sr. No</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Gender</th>
                <th>Hobby</th>
                <th>Course</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {data.map((user, index) => (
                <tr key={user.id}>
                  <td>{firstIndex + index + 1}</td>
                  <td>{user.firstname}</td>
                  <td>{user.lastname}</td>
                  <td>{user.email}</td>
                  <td>{user.gender}</td>
                  <td>{user.hobby}</td>
                  <td>{user.course}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-outline-danger me-4"
                      onClick={() => handelDelete(user.id)}
                    >
                      <i className="bi bi-trash-fill"></i> Delete
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-success "
                      onClick={() => handelEdit(user.id)}
                    >
                      <i className="bi bi-pen-fill"></i> Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="box ms-0 me-0 text-center ">
            {/* prev button  start*/}
            <button
              type="button"
              className="me-2 rounded-circle fs-1 btn text-info border-0 btn-color"
              onClick={() => setPage(page - 1)}
              disabled={list.length === 0 || page === 1}
            >
              <i className="bi bi-arrow-left-circle-fill"></i>
            </button>
            {/* prev button  end*/}

            {Array.from({ length: totalpage }, (_, index) => (
              <button
                type="button"
                className={`rounded-circle p-0 ps-1 me-2 fs-3 btn border-0 btn-color text-info ${ page === index + 1 ? "active" : ""}`}
                key={index}
                onClick={() => setPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}


            {/* next button start */}
            <button
              type="button"
              className="ms-2 rounded-circle fs-1 btn text-info border-0 btn-color"
              onClick={() => setPage(page + 1)}
              disabled={list.length === 0 || page === totalpage}
            >
              <i className="bi bi-arrow-right-circle-fill"></i>
            </button>
            {/* next button end */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
