// const { htmlPrefilter } = require("jquery");
// const Showvacantposition = require ('../services/Showvacantposition')


$(document).ready( function () {
    // import dateFormat, { masks } from "dateformat";
    $.date = function(dateObject) {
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
        } else

            return "-";
        
    };

    let passdata = ""

    $('#mytable').DataTable({
        // "processing": true,
        // "serverSide": true,
        // "paging": true,
        // "ordering": true,
        // "info": true,
        // "searching":true,
        // dom: 'Bfrtip', 
        ajax: {
            url: 'http://localhost:4000/CGPPHRWEB/showvacantposition',
            dataSrc: ""
        }, 

        order: [[ 8, "desc" ]],


      "columns": [
         { data: 'ControlNum' , visible: false }, 
         { data: 'ItemNo' },
         { data: 'Position' },
         { data: 'Step1' , render: function (data) {
            var salary = data.toLocaleString('en-US')
            var salaryP = "P " + salary + ".00"
            return salaryP;
         }
        },

         { data: 'DivisionName' },
         { data: 'DepartmentName'},
         { data: 'DatePublic' , visible: false , render: function (data) {
            passdata = data;
            return $.date(data) ;
         }
         },

         { data: 'Daterepublish', render: function (data) {

            var datapublish = $.date(passdata)
            var datarepublish = $.date(data)

            if (datapublish != "-" && datarepublish == "-") {

                return datapublish;
            }
            else if (datapublish == "-" && datarepublish == "-") {
            
                return datapublish;
            }
            else if (datapublish != "-" && datarepublish != "-") {
            
                return datarepublish;
            }
            // return datapublish;
         }
         },

         { data: 'CuffOFF' , render: function (data) { 
            // return $.date(data) ;  
            // var d = 
            return $.date(data) ;
         }
        },
        { data: null, render: function( data, type, row, meta ) {
            return ' <button id="Detailstable" data-id="'+ data.ControlNum + '" >Details</button> <button id="Applyposition" data-id="'+ data.ControlNum + '" >Apply</button>';
            } },
      ],
        columnDefs: [
            {
                "className": "dt-center", "targets": [1, 3, 4, 5, 6, 7, 8, 9]
            },

            { "searchable": false, "targets" : [3, 4] },
            {type: "date", "targets" : [7, 8] },

            {type: "num", "targets" : [1] },

            {type: "num-fmt", "targets" : [3] },

            {width: "120px", "targets" : [9] },
            {width: "5px", "targets" : [0] }
        ],

        // buttons: [
        //     {
        //         extend: 'edit',
        //         editor: myEditor
        //     }
        // ],
    });
  
    // $("div.refresh").html('<button type="button" onclick="refreshData()"><i class="refresh"></i></button>');
    $('<button id="refreshtable">Refresh</button>').appendTo('div.dataTables_length');

    $("#refreshtable").click(function() {
        var table = $('#mytable').DataTable();
        table.ajax.reload(null, false);
        // console.log ("haduken");
        // alert('hadukemmmdddn');
    });

    $("#mytable tbody").on( 'click' , '#Detailstable' , function() {
        var table = $('#mytable').DataTable();
        var IDvalue = this.getAttribute('data-id')

            $.get('http://localhost:4000/CGPPHRWEB/showdetailsposition'+ IDvalue , function(data){

            data2 = JSON.parse(JSON.stringify(data))
            window.alert('Educational Attainment: '+ data2[0].EducAtain  + '\n' 
            + 'Experience: '+ data2[0].Experience + '\n'
            + 'Training: '+ data2[0].Training +  '\n'
            + 'Eligibility: '+ data2[0].Eligibility);
            
            });

        

    });

    $("#mytable tbody").on( 'click', '#Applyposition' , function() {
        
          var table = $('#mytable').DataTable();
           var IDvalue = this.getAttribute('data-id')

                // $.get('http://localhost:4000/CGPPHRWEB/showvacantposition' , function(data){

                // data2 = JSON.parse(JSON.stringify(data))
                // window.alert(data2[0].ControlNum);
                
                // });
});



  });

 