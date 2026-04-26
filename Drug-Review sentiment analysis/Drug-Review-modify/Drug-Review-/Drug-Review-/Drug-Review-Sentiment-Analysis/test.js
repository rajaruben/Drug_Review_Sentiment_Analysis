function login() {
  const loginUrl = "http://localhost:3000/api/testhttp/user1";

  var username = document.getElementById('name1').value;
  var password = document.getElementById('password1').value;

  const data = {
      name: username,
      password: password,
  };

  fetch(loginUrl, {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
  })
  .then(function (response) {
      if (!response.ok) {
          throw new Error("Network response was not ok");
      }
      return response.json();
  })
  .then(function (responseData) {
      console.log(responseData.message);
      if (responseData.message==="Login successful") {
          // User exists, redirect to feedback form
          window.location.href = "http://127.0.0.1:5500/second.html";
      } if(responseData.message==="Invalid credentials"){
          // User does not exist, redirect to signup page
          console.log("heeeee");
          document.getElementById('userExist').innerText="Invalid Username or password";
          document.getElementById('invalidUser').style.display='block';
        
      }
  })
  .catch(function (error) {
      console.error("Fetch error:", error);
  });
}

function signup() {
  const signUpUrl = "http://localhost:3000/api/testhttp/user";

  var username = document.getElementById('name').value;
  var password = document.getElementById('password').value;

  const data = {
      name: username,
      password: password,
  };

  fetch(signUpUrl, {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
  })
  .then(function (response) {
      if (!response.ok) {
          throw new Error("Network response was not ok");
      }

      return response.json();
  })
  .then(function (responseData) {
      console.log(responseData.message);
      if(responseData.message==="User already exists")
      {
        // console.log("Hey");
        
        // setTimeout(() => {   }, 2000);
        window.location.href="http://127.0.0.1:5500/login.html";
        // document.getElementById('userExist').innerText="User Already Exist!!! Please Login In";
      }
      if (responseData.message === "Sign Up Successful") {
          // Signup successful, redirect to login page
          window.location.href = "http://127.0.0.1:5500/second.html";
      }
      // You can handle other cases here, such as if the user already exists
  })
  .catch(function (error) {
      console.error("Fetch error:", error);
  });
}

function addFeedback() {
  const feedbackUrl = "http://localhost:3000/api/testhttp/feedback";

  var tabletname = document.getElementById('tabname').value;
  var review = document.getElementById('review').value;
  var rating = document.getElementById('rating').value;

  const feedbackData = {
      tabletname: tabletname,
      review: review,
      rating: rating,
  };

  fetch(feedbackUrl, {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
      },
      body: JSON.stringify(feedbackData),
  })
  .then(function (response) {
      if (!response.ok) {
          throw new Error("Network response was not ok");
      }
      return response.json();
  })
  .then(function (responseData) {
      console.log(responseData.message);
  })
  .catch(function (error) {
      console.error("Fetch error:", error);
  });
}

