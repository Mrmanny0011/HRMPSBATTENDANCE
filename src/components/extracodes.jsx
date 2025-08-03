// import "./Dtable.css";
// import { useState, useRef } from "react";
// import DataTable from "datatables.net-react";
// import DT from "datatables.net-bs5";
// // import "datatables.net-dt/css/jquery.dataTables.css";
// import DT2 from "datatables.net-responsive-dt";

// // import "datatables.net-responsive-dt";
// // import "datatables.net-bs4";
// // import "datatables.net-dt";
// // import "datatables.net-responsive-bs4";
// // import "bootstrap";
// // import $ from "jquery";

// DataTable.use(DT);
// // DataTable.use(DT2);

// const DTable = () => {
//   // const [tableData, setTableData] = useState([
//   //   ["1", "123", "Driver", "10000", "Hiring", "HRMO"],
//   //   ["7", "500", "Janitor", "5000", "Hiring", "PLAANING"],
//   //   // ...
//   // ]);
//   const columns = [
//     { data: "PlantillaID" },
//     { data: "ApplicantID" },
//     { data: "FirstName" },
//     { data: "MiddleName" },
//     { data: "LastName" },
//     { data: "NameExt" },
//     { data: "ItemNo" },
//     { data: "EffectLastAppointment" },
//     { data: "FULLNAME" },
//   ];

//   // const table = useRef();

//   return (
//     <div>
//       <DataTable
//         processing="true"
//         serverSide="true"
//         ajax {
//         url="http://172.16.100.254/his/api/showplantilla.php"
//         type="GET"}

//         dataSrc=""
//         columns={columns}
//         // ref={table}
//         className="display"
//         // options={{
//         //   responsive: true,
//         //   select: true,
//         // }}
//       >
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>AID</th>
//             <th>First Name</th>
//             <th>Middle Name</th>
//             <th>Last Name</th>
//             <th>Item No</th>
//             <th>Effectivity of Last Appointment</th>
//             <th>Full Name</th>
//           </tr>
//         </thead>
//       </DataTable>
//     </div>
//   );
// };

// export default DTable;
