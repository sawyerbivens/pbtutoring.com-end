import PBTShield from "./pbt-shield.svg";
function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-blue-800 p-4 text-white">
      <div className="mx-auto flex w-full max-w-md flex-col gap-8">
        <h1 className="text-4xl font-bold italic">
          We&apos;re off to college.
        </h1>

        <p className="">
          Thank you for supporting Pulliam-Bivens Tutoring. Both of our tutors,
          Sawyer and Jonah, have moved on to pursue higher education. You can
          still reach us at the following email addresses:
        </p>

        <ul className="flex flex-col gap-2 pl-4 text-sm">
          <li>
            <a
              href="mailto:sawyerbivens06@gmail.com"
              className="cursor-pointer underline"
            >
              sawyerbivens06@gmail.com
            </a>{" "}
            - Now at University of Arkansas
          </li>
          <li>
            <a
              href="mailto:jbpulliam06@icloud.com"
              className="cursor-pointer underline"
            >
              jbpulliam06@icloud.com
            </a>{" "}
            - Now at Columbia University
          </li>
        </ul>

        <p>
          Once again, we thank everyone for supporting us in our tutoring
          endeavors.
        </p>

        <hr className="border border-blue-700" />

        <div className="flex flex-row items-center gap-4">
          <img src={PBTShield} height={32} width={32} />
          <p className="font-logo text-lg font-bold tracking-wide">
            PULLIAM-BIVENS TUTORING
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
