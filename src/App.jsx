import { useState } from "react";
import json from "./data.json";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";

const List = ({ list }) => {
  const [isExpend, setIsExpend] = useState({});
  return (
    <div className="container">
      {list?.map((node) => (
        <div key={node.id} className="file-folder">
          {node?.isFolder &&
            (isExpend?.[node.name] ? (
              <IoIosArrowDown
                className="icon"
                onClick={() =>
                  setIsExpend((prev) => ({
                    ...prev,
                    [node.name]: !prev[node.name],
                  }))
                }
              />
            ) : (
              <IoIosArrowForward
                className="icon"
                onClick={() =>
                  setIsExpend((prev) => ({
                    ...prev,
                    [node.name]: !prev[node.name],
                  }))
                }
              />
            ))}
          <span>{node.name}</span>
          {node?.children && (
            <div key={node.id} className="file-folder">
              {isExpend?.[node.name] && node.children && (
                <List list={node.children} />
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const App = () => {
  const [data, setData] = useState(json);

  return (
    <div>
      <h2>File/Folder Explorer</h2>
      <List list={data} />
    </div>
  );
};

export default App;
