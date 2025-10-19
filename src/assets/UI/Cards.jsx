import React from 'react';
import { FaBullhorn, FaChartLine, FaIndustry, FaUsers} from "react-icons/fa";

const Cards = () => {
  return (
    <>
    <div id="total-card">
      <div className="agile, cd" style={{backgroundColor:"#7E57C2"}}>
        <FaChartLine style={{height:"36.57px", width: "32px", marginTop:"40px"}}/>
        <h3>Agile Frameworks</h3>
        <p>Leverage agile frameworks to provide a robust synopsis for high level overviews.</p>
      </div>
      <div className="corporate, cd" style={{backgroundColor:"#AB47BC"}}>
        <FaIndustry style={{height:"36.57px", width: "32px", marginTop:"40px"}}/>
        <h3>Corporate Strategy</h3>
        <p>Iterative approaches to corporate strategy foster collaborative thinking to further the overall value proposition.</p>
      </div>
      <div className="diversity, cd" style={{backgroundColor:"#26A69A"}}>
        <FaUsers style={{height:"36.57px", width: "32px", marginTop:"40px"}}/>
        <h3>Workplace Diversity</h3>
        <p>Organically grow the holistic world view of disruptive innovation via workplace diversity and empowerment.</p>
      </div>
      <div className="survival, cd" style={{backgroundColor:"#29B6F6"}}>
        <FaBullhorn style={{height:"36.57px", width: "32px", marginTop:"40px"}}/>
        <h3>Survival Strategy</h3>
        <p>Bring to the table win-win survival strategies to ensure proactive domination.</p>
      </div>
    </div>
    </>
  )
}

export default Cards