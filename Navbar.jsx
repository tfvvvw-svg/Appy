import "./Navbar.css";

function Navbar({ items }) {
  return (
    <nav className="nav">
      <h3 className="logo">Appy</h3>
      <ul className="menu">
        {items.map((item) => (
          <select key={item.id} className="item">
            <option href={`#${item.name}`} className="link">
              {item.name}
            </option>
          </select>
        ))}
      </ul>
      <div className="act">
        <button className="btn">Get started</button>
      </div>
    </nav>
  );
}

export default Navbar;
