
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container vh-100 d-flex flex-column justify-content-center align-items-center">
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <Link href="/">
        <button className="btn btn-danger p-l-40 p-r-40 p-t-20 p-b-20 m-t-40">
          Go Back Home
        </button>
      </Link>
    </div>
  );
}