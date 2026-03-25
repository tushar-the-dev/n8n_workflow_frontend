// import Image from "next/image";
import styles from "./page.module.css";
import Form from "@/components/Form/Form";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>       
          {/* <a
            className={styles.secondary}
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a> */}
          <div className={styles.head}>
            <h1 className={styles.heading}>
              New Submission
            </h1>
            <p className={styles.subtitle}>
              Darwin • Design Intake v1.0
            </p>
          </div>
       <Form />
      </main>
    </div>
  );
}
