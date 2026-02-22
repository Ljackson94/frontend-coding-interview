/* Code for Sign in. Includes creation of fake database for users and password verification.*/

"use client";
import Button from "./components/Button/Button";
import TextBox from "./components/TextBox/TextBox";
import "./page.css";
import "./globals.css";
import Image from "next/image";
import UserDatabase from "./database";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import * as bcrypt from "bcryptjs";

// Get our Pexel images.
fetch("https://api.pexels.com/v1/search?query=nature&per_page=10", {
  headers: {
    Authorization: "Mz0iC21IFLz9HuN8ypIbJ54l8OuGnpW2IsVoQrYBEyagQXt1YeBEA7H0",
  },
});

// Create the database.
const myDB = new UserDatabase();

export default function SignInPage() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    const initDB = async () => {
      // Fill the database with dummy data.
      myDB.set("John Pretty", await bcrypt.hash("pass123*", 10));
      myDB.set("Jack Plenty", await bcrypt.hash("word456*", 10));
      myDB.set("Jill Printy", await bcrypt.hash("pass789*", 10));
      myDB.set("Jan Patty", await bcrypt.hash("phrase000*", 10));
      setDbReady(true);
    };
    initDB();
  }, []);

  // function for password verification.
  async function verifyPassword() {
    const storedHash = myDB.get(userName);

    if (!storedHash) {
      alert("User not found");
      return;
    }

    try {
      // bcryptjs compare to see if we have the right password
      const match = await bcrypt.compare(password, storedHash);
      if (match) {
        // If we do, go to the next page.
        router.push("/AllPics");
      } else {
        // If we don't, alert the user.
        alert("Invalid password");
      }
    } catch (error) {
      console.error("Error verifying password:", error);
    }
  }

  return (
    // Create the Sign-in page elements.
    <div className="container">
      <Image
        src="/logo.svg"
        alt="logo"
        width={75}
        height={75}
        className="image-logo"
      />
      <span className="global-font-header sign-in-title">
        Sign in to your account
      </span>
      <div>
        <span className="align-left global-font-title">Username</span>
        <TextBox
          inputType="text"
          handleInputChange={(event) => setUserName(event.target.value)}
          className="input-format"
        />
        <div className="group-row">
          <span className="align-left global-font-title">Password</span>
          <span className="align-right link-format">Forgot password?</span>
        </div>
        <TextBox
          inputType="password"
          handleInputChange={(event) => setPassword(event.target.value)}
          className="input-format"
        />
      </div>

      {/* Only enable the button if we have filled the database.*/}
      <Button onClick={() => verifyPassword()} disabled={!dbReady}>
        Sign in
      </Button>
    </div>
  );
}
