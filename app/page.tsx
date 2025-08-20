import Name from "../components/name";
/*export default function Page() {
  // common style for all inputs
  const inputStyle: React.CSSProperties = {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    marginTop: "5px",
    flex: 1,
  };

  return (
    <div style={{ backgroundColor: "black", minHeight: "100vh", padding: "20px" }}>
      <h1
        style={{
          textAlign: "center",
          textShadow: "0 0 20px #00f, 0 0 50px #00f, 0 0 80px #00f",
          color: "white",
          fontSize: "40px",
          marginBottom: "30px",
        }}
      >
        Hello World!!!
      </h1>

      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
          width: "500px",
          padding: "30px",
          color: "white",
          margin: "0 auto",
          borderRadius: "15px",
          boxShadow: "0 0 20px rgba(0,0,255,0.7)",
        }}
      >
        <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <label>
            Name:
            <input type="text" style={inputStyle} />
          </label>

          <label>
            Works to do:
            <div style={{ display: "flex", gap: "10px" }}>
              <input type="text" style={inputStyle} />
              <button
                type="button"
                style={{
                  padding: "10px 15px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#00f",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Add
              </button>
            </div>
          </label>

          <label>
            Time:
            <input type="time" style={inputStyle} />
          </label>

          <label>
            Status:
            <div style={{ display: "flex", gap: "10px" }}>
              <input type="text" style={inputStyle} />
              <button
                type="button"
                style={{
                  padding: "10px 15px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "green",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Update
              </button>
            </div>
          </label>
        </form>
      </div>
    </div>
  );
}*/
export default function Page(){
  return(
    <div>
      <h1 className="text-3xl font-bold">This is Main Page</h1>
      <Name/>
    </div>
  )
}