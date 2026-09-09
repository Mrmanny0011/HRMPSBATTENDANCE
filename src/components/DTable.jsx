import "./Dtable.css";
import React, { useEffect, useRef } from "react";
import $ from "jquery";
import Swal from "sweetalert2";
//styles

import "datatables.net-bs5";
import "datatables.net-responsive-bs5";
import "datatables.net-bs5/css/dataTables.bootstrap5.min.css";
import "datatables.net-responsive-bs5/css/responsive.bootstrap5.min.css";

const DataTableComponent = () => {
  const tableRef = useRef(null);
  let groupCounters = {};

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

    const runningsum = 0;
    let table = $(tableRef.current).DataTable({
      // processing: true,
      // serverSide: true,
      // scrollX: true,
      responsive: true,
      // autoWidth: false,

      ajax: {
        url: "http://172.16.100.254/ATTENDANCEPSB/PHP/attendanceview.php", // Replace with your API
        type: "GET",
        data: function (d) {
          // Get the date from the input box
          d.date = $("#date").val();
        },
        dataSrc: function (json) {
          const rows = Array.isArray(json) ? json : json.data || [];
          const groupCounters = {}; // reset per reload

          rows.forEach((row) => {
            const group = row.PsbOrder; // your group key
            groupCounters[group] = (groupCounters[group] || 0) + 1;
            row.NoFormatted = `${group}-${groupCounters[group]}`; // e.g. 1-1, 1-2
          });

          return rows;
        },
        cache: false,
      },

      pageLength: 25,

      columns: [
        {
          title: "No.",
          data: "NoFormatted",
          orderable: false, // still required to map data, but we won’t use it
        },
        { title: "FULL NAME", data: "FULLNAME" },

        {
          title: "Is Present (Yes/No?)",
          data: "IsPresent",
          render: function (data, type, row, meta) {
            // For "display" → show the switch
            if (type === "display") {
              const checked = data == -1 ? "checked" : "";
              return `
        <label class="switch">
          <input type="checkbox" class="toggle-switch" data-id="${row.ControlNum}" ${checked}>
          <span class="slider round"></span>
        </label>
      `;
            }

            // For "filter" (search) → use text version
            if (type === "filter") {
              return data == -1 ? "Present" : "Absent";
            }

            // For "sort" → keep raw numeric for correct ordering
            if (type === "sort") {
              return data;
            }

            // Default fallback
            return data;
          },
        },

        { title: "Position", data: "Position" },
        { title: "Division", data: "DivisionName" },
        { title: "Department", data: "DepartmentName" },
      ],

      columnDefs: [
        {
          className: "dt-center",
          targets: [0, 2, 5],
        },

        {
          className: "dt-left",
          targets: [1],
        },
        { orderable: true, targets: [0] },
        { searchable: true, targets: [2] },
        { searchable: false, targets: [0, 4] },
        // { type: "date", targets: [6, 7] },

        { type: "num", targets: [0] },

        // {type: "num-fmt", "targets" : [3] },
        // {width: "120px", "targets" : [9] },
        { width: "250px", targets: [1] },
      ],
      // order: [[0, "asc"]],

      destroy: true, // Ensures re-initialization does not happen
    });

    // 🔄 Auto-refresh every 5 seconds (safer than 1s)
    // let isPaused = false;
    // const interval = setInterval(() => {
    //   if (!isPaused) {
    //     table.ajax.reload(null, false); // false = don’t reset pagination
    //   }
    // }, 5000);

    $(tableRef.current).on("change", ".toggle-switch", function () {
      // isPaused = true; // 🛑 pause auto-refresh

      const checkbox = $(this);
      const id = checkbox.data("id");
      const isChecked = checkbox.is(":checked") ? -1 : 0;
      const originalState = checkbox.is(":checked"); // Save what user just did
      const newState = originalState ? -1 : 0; // Map to DB value

      Swal.fire({
        title: "Confirm Update",
        text:
          "Are you sure you want to mark this as " +
          (newState === -1 ? "Present" : "Absent") +
          "?",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, update it!",
        cancelButtonText: "Cancel",
      }).then((result) => {
        if (result.isConfirmed) {
          // ✅ Send AJAX if confirmed
          $.ajax({
            url: "http://172.16.100.254/ATTENDANCEPSB/PHP/updateAttendance.php",
            type: "POST",
            data: { id: id, isPresent: newState },
            success: function (response) {
              Swal.fire(
                "Updated!",
                "Attendance updated successfully.",
                "success"
              );
              console.log("Updated:", response);

              table.ajax.reload(null, false); // false = don’t reset pagination
            },
            error: function () {
              Swal.fire("Error!", "Error updating attendance.", "error");
              checkbox.prop("checked", !originalState); // revert if error
            },
          });
        } else {
          // ❌ If cancelled → revert switch
          checkbox.prop("checked", !originalState);
        }
      });
    });

    $(tableRef.current).on("preDraw.dt", function () {
      groupCounters = {}; // reset before each table draw
    });

    $("#date").on("change", function () {
      table.ajax.reload();
    });

    $("#refreshBtn").on("click", function () {
      // Reload the DataTable via AJAX
      console.log("gogogo");
      table.ajax.reload(null, false); // false = keep current page
    });

    return () => {
      table.destroy(); // Cleanup DataTable on unmount
    };
  }, []);

  return (
    <div className="container-fluid mt-3" class="datatable">
      <table
        ref={tableRef}
        className="display table table-striped table-bordered"
        style={{ width: "100%" }}
      ></table>
    </div>
  );
};

export default DataTableComponent;
