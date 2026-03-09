import React from "react";

function EmptyExecutants(){
    return(
        <table className="showTaskOptionsTable">
        <tbody>
          <tr>
            <td className="showTaskOptionsNameCell" style={{ pointerEvents:"none" }}>
              None
            </td>
            <td className="showTaskOptionsIconCell">
            </td>
          </tr>
        </tbody>
      </table>
    )
}

export default EmptyExecutants;