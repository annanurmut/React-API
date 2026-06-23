function List(props) {
  return (
    <li className="list-group-item">
      {props.contact.name} - {props.contact.telp}
    </li>
  );
}

export default List;