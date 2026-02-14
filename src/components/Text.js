import React, { useState } from "react";

export default function Text(props) {
  const [text, setText] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copy Text");

  const onChangeFunc = (event) => {
    setText(event.target.value);
  };

  const convertToUppercase = () => {
    setText(text.toUpperCase());
    props.ShowAlert("success", "Converted into Uppercase Successfully");
  };

  const convertToLowercase = () => {
    setText(text.toLowerCase());
    props.ShowAlert("success", "Converted into Lowercase Successfully");
  };

  const removeExtraSpace = () => {
    setText(text.replace(/\s+/g, " ").trim());
    props.ShowAlert("success", "Extra spaces removed successfully");
  };

  const clearText = () => {
    setText("");
    props.ShowAlert("success", "Cleared all text successfully");
  };

  const copyText = async () => {
    if (text.length > 0) {
      await navigator.clipboard.writeText(text);
      setCopyLabel("Copied!");
      props.ShowAlert("success", "Copied to clipboard successfully");

      setTimeout(() => {
        setCopyLabel("Copy Text");
      }, 2000);
    }
  };

  const words = text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <>
      <div className="container my-3">
        <h1>{props.heading}</h1>

        <textarea
          className="form-control"
          value={text}
          style={{ backgroundColor: props.myColor }}
          onChange={onChangeFunc}
          rows="6"
          placeholder="Enter text here"
        />

        <button disabled={!text} className="btn btn-primary my-2" onClick={convertToUppercase}>
          Convert to Uppercase
        </button>

        <button disabled={!text} className="btn btn-primary my-2 mx-2" onClick={convertToLowercase}>
          Convert to Lowercase
        </button>

        <button disabled={!text} className="btn btn-primary my-2 mx-2" onClick={removeExtraSpace}>
          Remove Extra Spaces
        </button>

        <button disabled={!text} className="btn btn-primary my-2 mx-2" onClick={clearText}>
          Clear Text
        </button>

        <button disabled={!text} className="btn btn-primary my-2 mx-2" onClick={copyText}>
          {copyLabel}
        </button>
      </div>

      <div className="container my-3">
        <h1>Your Text Summary</h1>
        <p>{words} Words and {text.length} Characters</p>
        <p>{(0.008 * words).toFixed(2)} minutes to read</p>

        <h2>Preview</h2>
        <textarea
          className="form-control"
          style={{ backgroundColor: props.myColor }}
          value={text}
          rows="6"
          readOnly
        />
      </div>
    </>
  );
}
