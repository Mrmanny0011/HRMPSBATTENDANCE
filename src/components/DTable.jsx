import "./Dtable.css";
import React, { useEffect, useRef } from "react";
import $ from "jquery";

//styles
import "datatables.net-dt";
// import "datatables.net-responsive-dt/css/responsive.dataTables.css";
import "datatables.net-dt/css/dataTables.dataTables.css";
// import "datatables.net-bs5/css/dataTables.bootstrap5.css";
// import "datatables.net-bs5";

const DataTableComponent = () => {
  const tableRef = useRef(null);

  useEffect(() => {
    $.date = function (dateObject) {
      if (dateObject != null) {
        var d = new Date(dateObject);
        var day = d.getDate();
        var month = d.getMonth() + 1;
        var year = d.getFullYear();
        if (day < 10) {
          day = "0" + day;
        }
        if (month < 10) {
          month = "0" + month;
        }
        var date = month + "/" + day + "/" + year;

        return date;
      } else return "-";
    };

    const table = $(tableRef.current).DataTable({
      // processing: true,
      // serverSide: true,
      ajax: {
        url: "http://172.16.100.254/his/api/showplantilla.php", // Replace with your API
        type: "GET",
        dataSrc: "", // Adjust this based on your API response
        // dataType: "json",
        // contentType: "application/json; charset=utf-8",
      },

      pageLength: 25,

      columns: [
        { title: "Item No.", data: "ItemNo" },
        { title: "FULL NAME", data: "FULLNAME" },
        { title: "Position", data: "PositionName" },
        { title: "Status", data: "StatusAppointment" },
        { title: "Division", data: "DivisionName" },
        { title: "Department", data: "DepartmentName" },
        {
          title: "Effectity of Last Appointment (mm/dd/yyyy)",
          data: "EffectLastAppointment",
          render: function (data) {
            return $.date(data);
          },
        },
        {
          title: "Birthday  (mm/dd/yyyy)",
          data: "Birthday",
          render: function (data) {
            return $.date(data);
          },
        },
      ],

      columnDefs: [
        {
          className: "dt-center",
          targets: [0, 2, 6, 7],
        },

        {
          className: "dt-left",
          targets: [1],
        },

        { searchable: false, targets: [4, 7] },
        { type: "date", targets: [6, 7] },

        { type: "num", targets: [0] },

        // {type: "num-fmt", "targets" : [3] },

        // {width: "120px", "targets" : [9] },
        { width: "150px", targets: [3] },
      ],

      destroy: true, // Ensures re-initialization does not happen
    });

    return () => {
      table.destroy(); // Cleanup DataTable on unmount
    };
  }, []);

  return (
    <div className="container mt-3" class="datatable">
      <table
        ref={tableRef}
        className="display table table-striped table-bordered"
        style={{ width: "100%" }}
      ></table>
    </div>
  );
};

export default DataTableComponent;
