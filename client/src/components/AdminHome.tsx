import RichTextEditor from "react-rte";

import "../styles/AdminHome.scss";
import { useState } from "react";

export default function AdminHome({ onChange }: any) {
  // RICH TEXT EDITOR
  const [valueShortDescription, setValueShortDescription] = useState(
    RichTextEditor.createEmptyValue(),
  );

  const [valueLargeDescription, setValueLargeDescription] = useState(
    RichTextEditor.createEmptyValue(),
  );

  const handleOnChangeShortDescription = (value: any) => {
    setValueShortDescription(value);
    if (onChange) {
      onChange(value.toString("html"));
    }
  };

  const handleOnChangeLargeDescription = (value: any) => {
    setValueLargeDescription(value);
    if (onChange) {
      onChange(value.toString("html"));
    }
  };

  return (
    <div className="admin-home">
      <header className="admin-home__header">
        <h1>ADMIN PANEL</h1>
      </header>

      <section className="admin-home__content">
        <div className="admin_form">
          <div className="RichTextEditor" style={{ minHeight: "400px" }}>
            <label>Service Short Description</label>
            <RichTextEditor
              value={valueShortDescription}
              onChange={handleOnChangeShortDescription}
            />
          </div>
          <div className="RichTextEditor" style={{ minHeight: "400px" }}>
            <label>Service Large Description</label>
            <RichTextEditor
              value={valueLargeDescription}
              onChange={handleOnChangeLargeDescription}
            />
          </div>
        </div>
        <div>
          <button
            onClick={() => console.log("save service")}
            className="button--light"
          >
            ΑΠΟΘΗΚΕΥΣΗ
          </button>
        </div>
      </section>
    </div>
  );
}
