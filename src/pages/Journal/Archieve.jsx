export default function Archieve() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Journal Archieve</h2>
      <p className="mb-4">
        Explore past issues and publications of the ORSN Journal. Each issue contains peer-reviewed articles and research papers 
        .
      </p>
      <ul className="list-disc ml-6">
        {/* Making not visible  
        <li>Volume 3, Issue 2 – December 2025</li>
        <li>Volume 3, Issue 1 – June 2025</li>
        <li>Volume 2, Issue 2 – December 2024</li>
        <li>Volume 2, Issue 1 – June 2024</li>
        <li>Volume 1, Issue 2 – December 2023</li>
        <li>Volume 1, Issue 1 – June 2023</li>
        */}
        <ul className="list-disc ml-6">
  <li>
    <a
      href="https://www.nepjol.info/index.php/ijsirt/issue/view/5567"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:underline"
    >
      Volume 3, Issue 2 – December 2025
    </a>
  </li>
  <li>
    <a
      href="https://www.nepjol.info/index.php/ijsirt/issue/view/5206"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:underline"
    >
      Volume 3, Issue 1 – June 2025
    </a>
  </li>
  <li>
    <a
      href="https://www.nepjol.info/index.php/ijsirt/issue/view/4622"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:underline"
    >
      Volume 2, Issue 2 – December 2024
    </a>
  </li>
  <li>
    <a
      href="https://www.nepjol.info/index.php/ijsirt/issue/view/4286"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:underline"
    >
      Volume 2, Issue 1 – June 2024
    </a>
  </li>
  <li>
    <a
      href="https://www.nepjol.info/index.php/ijsirt/issue/view/3767"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:underline"
    >
      Volume 1, Issue 2 – December 2023
    </a>
  </li>
  <li>
    <a
      href="https://www.nepjol.info/index.php/ijsirt/issue/view/3410"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:underline"
    >
      Volume 1, Issue 1 – June 2023
    </a>
  </li>
</ul>

      </ul>
      <p className="mt-4">
        More archives will be added as new issues are published.
      </p>
    </div>
  );
}
