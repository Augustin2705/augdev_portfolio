const NavItem = ({ label, target }) => {
  return (
    <li className="nav-item">
      <a className="nav-link" href={`#${target}`}>
        {label}
      </a>
    </li>
  );
};

export default NavItem;
