window.BENCHMARK_DATA = {
  "lastUpdate": 1798451404963,
  "repoUrl": "https://github.com/xgi-org/xgi",
  "entries": {
    "XGI Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "429ea3283c999482af9e2bb9d3954bd61513ffd4",
          "message": "Update tensor.py\n\nFix #674",
          "timestamp": "2025-05-04T08:00:38-04:00",
          "tree_id": "f611797ef60919c7957a2dfdef4a291d88b47f41",
          "url": "https://github.com/xgi-org/xgi/commit/429ea3283c999482af9e2bb9d3954bd61513ffd4"
        },
        "date": 1746360093622,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 93.87386216065892,
            "unit": "iter/sec",
            "range": "stddev: 0.00016985512413491676",
            "extra": "mean: 10.65259250001418 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 60.731885294058266,
            "unit": "iter/sec",
            "range": "stddev: 0.0003905085403583234",
            "extra": "mean: 16.465815200007228 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.435295326250227,
            "unit": "iter/sec",
            "range": "stddev: 0.0423436892225592",
            "extra": "mean: 35.16756159999659 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 28.13843291856048,
            "unit": "iter/sec",
            "range": "stddev: 0.03887888565058615",
            "extra": "mean: 35.53858179999736 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 22.61368490750987,
            "unit": "iter/sec",
            "range": "stddev: 0.03367136723391091",
            "extra": "mean: 44.22101059999761 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1234.6331386368213,
            "unit": "iter/sec",
            "range": "stddev: 0.00002264693474575265",
            "extra": "mean: 809.9572000020316 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 134.65467270570596,
            "unit": "iter/sec",
            "range": "stddev: 0.0006264229470696664",
            "extra": "mean: 7.426403999997433 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 15194.958919442584,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027628951831139724",
            "extra": "mean: 65.81130000427038 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 263.8267232516791,
            "unit": "iter/sec",
            "range": "stddev: 0.00006254630970429469",
            "extra": "mean: 3.7903665999976965 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10729.015120682592,
            "unit": "iter/sec",
            "range": "stddev: 0.000011559221206338634",
            "extra": "mean: 93.20519998823329 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9612.861239300244,
            "unit": "iter/sec",
            "range": "stddev: 0.000004255693128848501",
            "extra": "mean: 104.02730000009797 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 250.16306879647243,
            "unit": "iter/sec",
            "range": "stddev: 0.0001274705804792684",
            "extra": "mean: 3.9973925999987614 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8597.225159413876,
            "unit": "iter/sec",
            "range": "stddev: 0.000005504108387653416",
            "extra": "mean: 116.31660000261945 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 188.77888135191645,
            "unit": "iter/sec",
            "range": "stddev: 0.00011605756051870501",
            "extra": "mean: 5.297202699998138 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.75181751200504,
            "unit": "iter/sec",
            "range": "stddev: 0.05933538322191495",
            "extra": "mean: 85.09322060000102 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.746244310170416,
            "unit": "iter/sec",
            "range": "stddev: 0.0653541273942137",
            "extra": "mean: 85.13359450000166 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 50.23337723796676,
            "unit": "iter/sec",
            "range": "stddev: 0.0010982570920064928",
            "extra": "mean: 19.907082800003195 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 34.27189898947603,
            "unit": "iter/sec",
            "range": "stddev: 0.002192068326892624",
            "extra": "mean: 29.178423999996994 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "2ff03712cd1c823a1cbf622718f17340a6839a85",
          "message": "Update references",
          "timestamp": "2025-05-29T10:08:59-04:00",
          "tree_id": "b8281a2f8d9fec1e591e9f623e760669a1cb17ce",
          "url": "https://github.com/xgi-org/xgi/commit/2ff03712cd1c823a1cbf622718f17340a6839a85"
        },
        "date": 1748527792389,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 94.46248446992185,
            "unit": "iter/sec",
            "range": "stddev: 0.0004516127312645748",
            "extra": "mean: 10.586213199997019 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 60.90415358655169,
            "unit": "iter/sec",
            "range": "stddev: 0.00033288909403114415",
            "extra": "mean: 16.4192413999956 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.28595451510594,
            "unit": "iter/sec",
            "range": "stddev: 0.0417036170250321",
            "extra": "mean: 35.353235099984204 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 28.031605444522167,
            "unit": "iter/sec",
            "range": "stddev: 0.03854769880952422",
            "extra": "mean: 35.67401810000206 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 22.504380342609416,
            "unit": "iter/sec",
            "range": "stddev: 0.033758574621877445",
            "extra": "mean: 44.43579359999603 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1234.6582904107754,
            "unit": "iter/sec",
            "range": "stddev: 0.00002279129731020078",
            "extra": "mean: 809.9407000031533 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 132.94255136252858,
            "unit": "iter/sec",
            "range": "stddev: 0.0007090847009536687",
            "extra": "mean: 7.522046099995805 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 14537.482718176683,
            "unit": "iter/sec",
            "range": "stddev: 0.00000717177752382012",
            "extra": "mean: 68.78770000184886 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 247.37799731542137,
            "unit": "iter/sec",
            "range": "stddev: 0.0001837101226745333",
            "extra": "mean: 4.042396699998108 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10068.891353784125,
            "unit": "iter/sec",
            "range": "stddev: 0.000013483941272807978",
            "extra": "mean: 99.31580000852591 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9243.673399201272,
            "unit": "iter/sec",
            "range": "stddev: 0.000009795228606897535",
            "extra": "mean: 108.18209999570172 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 247.76696308046337,
            "unit": "iter/sec",
            "range": "stddev: 0.00019772859700138324",
            "extra": "mean: 4.036050599995633 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7566.219553274472,
            "unit": "iter/sec",
            "range": "stddev: 0.000007521307145325889",
            "extra": "mean: 132.16640000450752 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 177.30986256698628,
            "unit": "iter/sec",
            "range": "stddev: 0.00013443151714751742",
            "extra": "mean: 5.639844199993149 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.381960207242352,
            "unit": "iter/sec",
            "range": "stddev: 0.061805740597029035",
            "extra": "mean: 87.858328599998 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.646780272691624,
            "unit": "iter/sec",
            "range": "stddev: 0.06690492159524969",
            "extra": "mean: 85.86063930000591 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 51.318872704820116,
            "unit": "iter/sec",
            "range": "stddev: 0.0012283861450006065",
            "extra": "mean: 19.486008699993818 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 33.37061865927394,
            "unit": "iter/sec",
            "range": "stddev: 0.0018330662320698969",
            "extra": "mean: 29.966480699994236 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "1dd25d0b73507af53ffbe4631f4257f08c2f82aa",
          "message": "Fix affiliations",
          "timestamp": "2025-05-29T14:30:11-04:00",
          "tree_id": "27422f8a890778e42d47e398354d8362422f027a",
          "url": "https://github.com/xgi-org/xgi/commit/1dd25d0b73507af53ffbe4631f4257f08c2f82aa"
        },
        "date": 1748543472381,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 93.06056487654051,
            "unit": "iter/sec",
            "range": "stddev: 0.0012732765069088815",
            "extra": "mean: 10.745690199996716 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 60.5957339912588,
            "unit": "iter/sec",
            "range": "stddev: 0.0004070713553609541",
            "extra": "mean: 16.502811899997027 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.938792569802764,
            "unit": "iter/sec",
            "range": "stddev: 0.04041960832852467",
            "extra": "mean: 34.55569189999608 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 28.49554323007293,
            "unit": "iter/sec",
            "range": "stddev: 0.03755557656923393",
            "extra": "mean: 35.09320710000168 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 21.884074895015672,
            "unit": "iter/sec",
            "range": "stddev: 0.0358431313998302",
            "extra": "mean: 45.695328900001186 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1167.5732678472027,
            "unit": "iter/sec",
            "range": "stddev: 0.000032240575509718775",
            "extra": "mean: 856.4773000017567 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 130.329634925762,
            "unit": "iter/sec",
            "range": "stddev: 0.000680751293284124",
            "extra": "mean: 7.672852000004582 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 13667.06483339168,
            "unit": "iter/sec",
            "range": "stddev: 0.00000787657026195858",
            "extra": "mean: 73.16860000230463 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 255.6544958342278,
            "unit": "iter/sec",
            "range": "stddev: 0.00005719002834191231",
            "extra": "mean: 3.911529099994482 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10670.855332222884,
            "unit": "iter/sec",
            "range": "stddev: 0.000015137649555487298",
            "extra": "mean: 93.71320000752803 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9624.500127229176,
            "unit": "iter/sec",
            "range": "stddev: 0.000008164416775307307",
            "extra": "mean: 103.90150000318954 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 252.32173847645927,
            "unit": "iter/sec",
            "range": "stddev: 0.0002037866385260961",
            "extra": "mean: 3.96319400000209 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8051.549238886052,
            "unit": "iter/sec",
            "range": "stddev: 0.000019724886976235518",
            "extra": "mean: 124.19969999939441 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 189.97334370026763,
            "unit": "iter/sec",
            "range": "stddev: 0.00020156073214158603",
            "extra": "mean: 5.263896400001045 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.890812283265,
            "unit": "iter/sec",
            "range": "stddev: 0.06008766984073381",
            "extra": "mean: 84.09854400000825 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.539610333300242,
            "unit": "iter/sec",
            "range": "stddev: 0.06887744962238526",
            "extra": "mean: 86.65803879999885 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 50.94052147017529,
            "unit": "iter/sec",
            "range": "stddev: 0.0015145598155313854",
            "extra": "mean: 19.630737399998566 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 34.21781772754088,
            "unit": "iter/sec",
            "range": "stddev: 0.0011539937031183184",
            "extra": "mean: 29.22454049999601 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "eecad09dc650ac1db24b7a75f23145678f272703",
          "message": "Updated XGI publications",
          "timestamp": "2025-06-20T09:47:39-04:00",
          "tree_id": "823a95d4cc1961d0220fa0e44225a1ebd0d0c96b",
          "url": "https://github.com/xgi-org/xgi/commit/eecad09dc650ac1db24b7a75f23145678f272703"
        },
        "date": 1750427315776,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 94.7192044920456,
            "unit": "iter/sec",
            "range": "stddev: 0.00022796732059308375",
            "extra": "mean: 10.557521100000145 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 60.70769964435908,
            "unit": "iter/sec",
            "range": "stddev: 0.0003617101287769824",
            "extra": "mean: 16.47237509999968 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.12271126829526,
            "unit": "iter/sec",
            "range": "stddev: 0.044645487914681675",
            "extra": "mean: 35.558449200001974 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 27.818011818264633,
            "unit": "iter/sec",
            "range": "stddev: 0.04008771300953",
            "extra": "mean: 35.94793210000091 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 22.394417025253155,
            "unit": "iter/sec",
            "range": "stddev: 0.03557504380321231",
            "extra": "mean: 44.65398670000411 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1277.474484038978,
            "unit": "iter/sec",
            "range": "stddev: 0.000021455288739660213",
            "extra": "mean: 782.7945000030923 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 133.73997239412793,
            "unit": "iter/sec",
            "range": "stddev: 0.0006784591295482861",
            "extra": "mean: 7.47719610000388 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 15741.040984647407,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028238232903408096",
            "extra": "mean: 63.52820000756764 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 267.0048657098407,
            "unit": "iter/sec",
            "range": "stddev: 0.00005415561488058124",
            "extra": "mean: 3.745250099998998 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 11017.60834129396,
            "unit": "iter/sec",
            "range": "stddev: 0.000007644801518943918",
            "extra": "mean: 90.76380000294648 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9863.89793625141,
            "unit": "iter/sec",
            "range": "stddev: 0.000008831182222488052",
            "extra": "mean: 101.37980000024527 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 269.1811850209928,
            "unit": "iter/sec",
            "range": "stddev: 0.00034904467353930464",
            "extra": "mean: 3.7149699000025294 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8772.814801816488,
            "unit": "iter/sec",
            "range": "stddev: 0.000007544811391091233",
            "extra": "mean: 113.98849999579852 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 194.21155565726394,
            "unit": "iter/sec",
            "range": "stddev: 0.00020410075961105258",
            "extra": "mean: 5.14902420000567 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.557491828905215,
            "unit": "iter/sec",
            "range": "stddev: 0.06374824593355978",
            "extra": "mean: 86.52396340000053 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 14.690733527776148,
            "unit": "iter/sec",
            "range": "stddev: 0.04600998013171258",
            "extra": "mean: 68.07012039999734 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 47.67047725394467,
            "unit": "iter/sec",
            "range": "stddev: 0.001854914275435768",
            "extra": "mean: 20.97734399999638 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.69112319231214,
            "unit": "iter/sec",
            "range": "stddev: 0.0016265779093584186",
            "extra": "mean: 30.589343600013308 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f6d1c9d0c36f51461b197b0cfca7774e90f3b1b6",
          "message": "fix JSON error (#677)",
          "timestamp": "2025-07-31T15:24:02-04:00",
          "tree_id": "0736a79a3607819fd41f340d2a455b1d725001ac",
          "url": "https://github.com/xgi-org/xgi/commit/f6d1c9d0c36f51461b197b0cfca7774e90f3b1b6"
        },
        "date": 1753989897215,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 97.39296846336553,
            "unit": "iter/sec",
            "range": "stddev: 0.00022461943803751537",
            "extra": "mean: 10.267681700000253 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 59.562543967952706,
            "unit": "iter/sec",
            "range": "stddev: 0.0003968089059530765",
            "extra": "mean: 16.78907470000013 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.85673094792054,
            "unit": "iter/sec",
            "range": "stddev: 0.04088120517044259",
            "extra": "mean: 34.653959999999984 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 28.41782898784079,
            "unit": "iter/sec",
            "range": "stddev: 0.03806760372451175",
            "extra": "mean: 35.189176500001906 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 22.837209131630967,
            "unit": "iter/sec",
            "range": "stddev: 0.03337781913743808",
            "extra": "mean: 43.788187699999526 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1322.2939419817976,
            "unit": "iter/sec",
            "range": "stddev: 0.000016292356110529715",
            "extra": "mean: 756.2614999969242 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 133.77514447647397,
            "unit": "iter/sec",
            "range": "stddev: 0.000492539121298106",
            "extra": "mean: 7.475230200000738 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 15998.950470504773,
            "unit": "iter/sec",
            "range": "stddev: 0.000003660260873111284",
            "extra": "mean: 62.504099993532236 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 257.54261184159236,
            "unit": "iter/sec",
            "range": "stddev: 0.0000579205075042037",
            "extra": "mean: 3.8828526000003194 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 11717.450094610407,
            "unit": "iter/sec",
            "range": "stddev: 0.000009259042113283496",
            "extra": "mean: 85.34280000560557 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 10444.835081568173,
            "unit": "iter/sec",
            "range": "stddev: 0.00001527114281060923",
            "extra": "mean: 95.74109999732627 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 280.1629450098837,
            "unit": "iter/sec",
            "range": "stddev: 0.00009492857011580634",
            "extra": "mean: 3.569351400003029 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 9300.084909987963,
            "unit": "iter/sec",
            "range": "stddev: 0.000004333381499191115",
            "extra": "mean: 107.52589999754036 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 203.57160269800065,
            "unit": "iter/sec",
            "range": "stddev: 0.00011800452651319181",
            "extra": "mean: 4.9122764999964375 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 12.218489185962422,
            "unit": "iter/sec",
            "range": "stddev: 0.05913576584714554",
            "extra": "mean: 81.84317920000126 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 15.040086070682355,
            "unit": "iter/sec",
            "range": "stddev: 0.0452439111129816",
            "extra": "mean: 66.48898120000126 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 52.96385017022422,
            "unit": "iter/sec",
            "range": "stddev: 0.0006373816876644083",
            "extra": "mean: 18.88080260000038 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 33.92273520370585,
            "unit": "iter/sec",
            "range": "stddev: 0.0019050902222388943",
            "extra": "mean: 29.478755000002366 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "448637867092c9f8b4899b0f3562208a730bf914",
          "message": "Update using-xgi.rst",
          "timestamp": "2025-08-17T12:12:44-04:00",
          "tree_id": "8bdea31fd9fbb70508b2d9a9a30eda8216fb1d55",
          "url": "https://github.com/xgi-org/xgi/commit/448637867092c9f8b4899b0f3562208a730bf914"
        },
        "date": 1755447220433,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 95.92871345425135,
            "unit": "iter/sec",
            "range": "stddev: 0.0002365613295466765",
            "extra": "mean: 10.424407500022426 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 59.38565198599997,
            "unit": "iter/sec",
            "range": "stddev: 0.00035836483498946794",
            "extra": "mean: 16.839084299954266 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.97117432469722,
            "unit": "iter/sec",
            "range": "stddev: 0.041578422299922",
            "extra": "mean: 34.517068200011636 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 28.52577136282969,
            "unit": "iter/sec",
            "range": "stddev: 0.038899107822195716",
            "extra": "mean: 35.0560195999833 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 22.746642889505797,
            "unit": "iter/sec",
            "range": "stddev: 0.03353244148905112",
            "extra": "mean: 43.96253130000787 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1278.5130790460769,
            "unit": "iter/sec",
            "range": "stddev: 0.000013262310303147026",
            "extra": "mean: 782.1586000090974 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 134.36239701674154,
            "unit": "iter/sec",
            "range": "stddev: 0.0005314228180826568",
            "extra": "mean: 7.4425585000199135 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 15718.673473715264,
            "unit": "iter/sec",
            "range": "stddev: 0.000003745678743556509",
            "extra": "mean: 63.6185999837835 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 255.29213576865965,
            "unit": "iter/sec",
            "range": "stddev: 0.0001102959222979567",
            "extra": "mean: 3.917081100007635 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 11865.760273570795,
            "unit": "iter/sec",
            "range": "stddev: 0.000011293576068181083",
            "extra": "mean: 84.27610005128372 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 10107.064133611955,
            "unit": "iter/sec",
            "range": "stddev: 0.000008997544416003442",
            "extra": "mean: 98.94069996789767 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 264.6539977160749,
            "unit": "iter/sec",
            "range": "stddev: 0.00017047214751096892",
            "extra": "mean: 3.778518399985842 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 9373.222019455729,
            "unit": "iter/sec",
            "range": "stddev: 0.000003937461162807709",
            "extra": "mean: 106.6868999714643 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 199.62050146585514,
            "unit": "iter/sec",
            "range": "stddev: 0.00015821556855932846",
            "extra": "mean: 5.009505499970146 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 12.232840108607897,
            "unit": "iter/sec",
            "range": "stddev: 0.058154535778780464",
            "extra": "mean: 81.74716509997779 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 14.783199136631824,
            "unit": "iter/sec",
            "range": "stddev: 0.04413141119573306",
            "extra": "mean: 67.64435699997193 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 50.28952433505527,
            "unit": "iter/sec",
            "range": "stddev: 0.0008862414276022483",
            "extra": "mean: 19.884856999988187 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 34.193478023563436,
            "unit": "iter/sec",
            "range": "stddev: 0.0015506970559957685",
            "extra": "mean: 29.24534319997747 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "794a05201ec2d387b49b819ca87b580b8b01281a",
          "message": "Updated pubs",
          "timestamp": "2025-10-15T08:37:41-04:00",
          "tree_id": "5f28932bc7ead529b5a98acfe3b3d6e31cc06e97",
          "url": "https://github.com/xgi-org/xgi/commit/794a05201ec2d387b49b819ca87b580b8b01281a"
        },
        "date": 1760531942399,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 93.30498653200685,
            "unit": "iter/sec",
            "range": "stddev: 0.00024278815581948494",
            "extra": "mean: 10.717540799997494 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 59.23652682523546,
            "unit": "iter/sec",
            "range": "stddev: 0.00034417164619105704",
            "extra": "mean: 16.88147590000142 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.41930296578182,
            "unit": "iter/sec",
            "range": "stddev: 0.04225838357264205",
            "extra": "mean: 35.187351399999045 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 27.625146464728623,
            "unit": "iter/sec",
            "range": "stddev: 0.040603956885631794",
            "extra": "mean: 36.19890309999931 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 21.639184685724743,
            "unit": "iter/sec",
            "range": "stddev: 0.03681843705951795",
            "extra": "mean: 46.21246199999831 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1236.8449174555285,
            "unit": "iter/sec",
            "range": "stddev: 0.000019564074920519463",
            "extra": "mean: 808.5088000015617 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 126.83462157990299,
            "unit": "iter/sec",
            "range": "stddev: 0.0021089734284801638",
            "extra": "mean: 7.884282599999893 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 13865.47164838576,
            "unit": "iter/sec",
            "range": "stddev: 0.00001913987275604224",
            "extra": "mean: 72.12159999738788 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 245.71433654230995,
            "unit": "iter/sec",
            "range": "stddev: 0.00038183329076213224",
            "extra": "mean: 4.069766599995717 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10341.0691430942,
            "unit": "iter/sec",
            "range": "stddev: 0.000018741821465418877",
            "extra": "mean: 96.70179999403672 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9346.563081899632,
            "unit": "iter/sec",
            "range": "stddev: 0.000004882285339539105",
            "extra": "mean: 106.9911999991291 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 248.1285216415171,
            "unit": "iter/sec",
            "range": "stddev: 0.0001478554321568138",
            "extra": "mean: 4.0301695000010795 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8381.30934485262,
            "unit": "iter/sec",
            "range": "stddev: 0.000007982961025670866",
            "extra": "mean: 119.3131000007952 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 179.0347417096097,
            "unit": "iter/sec",
            "range": "stddev: 0.0005410949648374066",
            "extra": "mean: 5.585508099997583 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.70195948000868,
            "unit": "iter/sec",
            "range": "stddev: 0.06030028721188232",
            "extra": "mean: 85.45577360000038 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.732908871105794,
            "unit": "iter/sec",
            "range": "stddev: 0.06644206437856405",
            "extra": "mean: 85.2303560000081 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 51.652727412009085,
            "unit": "iter/sec",
            "range": "stddev: 0.0012355520977047794",
            "extra": "mean: 19.360061899993752 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 29.904720182263432,
            "unit": "iter/sec",
            "range": "stddev: 0.001258672837378565",
            "extra": "mean: 33.43953710000278 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "2103af52ef4f73ddfce1eef89571403dd1fc97e8",
          "message": "Update using-xgi.rst",
          "timestamp": "2025-11-04T11:56:51-05:00",
          "tree_id": "2d1d5072797d198e98bd63c211c1723c0e0223a6",
          "url": "https://github.com/xgi-org/xgi/commit/2103af52ef4f73ddfce1eef89571403dd1fc97e8"
        },
        "date": 1762275469555,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 86.64836474128816,
            "unit": "iter/sec",
            "range": "stddev: 0.0017914828254880484",
            "extra": "mean: 11.540898700001634 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 58.92025116312529,
            "unit": "iter/sec",
            "range": "stddev: 0.00037977509407546514",
            "extra": "mean: 16.97209330000007 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.236950038702098,
            "unit": "iter/sec",
            "range": "stddev: 0.04120085046693049",
            "extra": "mean: 35.4145896999988 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 28.240502809274847,
            "unit": "iter/sec",
            "range": "stddev: 0.03899813321509426",
            "extra": "mean: 35.410134400000004 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 21.64565517867786,
            "unit": "iter/sec",
            "range": "stddev: 0.03832931049126539",
            "extra": "mean: 46.198647800000714 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1155.992787990689,
            "unit": "iter/sec",
            "range": "stddev: 0.00003342541751712015",
            "extra": "mean: 865.0573000011264 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 131.7803215713739,
            "unit": "iter/sec",
            "range": "stddev: 0.0005567496179992776",
            "extra": "mean: 7.5883864000012125 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 13299.21641018063,
            "unit": "iter/sec",
            "range": "stddev: 0.00000726597866937881",
            "extra": "mean: 75.19239999993488 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 248.8897402024759,
            "unit": "iter/sec",
            "range": "stddev: 0.0002435014364468784",
            "extra": "mean: 4.017843399999066 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10239.564859583354,
            "unit": "iter/sec",
            "range": "stddev: 0.000009649512551995435",
            "extra": "mean: 97.66039999874465 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8856.768342157318,
            "unit": "iter/sec",
            "range": "stddev: 0.000008764028044118117",
            "extra": "mean: 112.90800000267609 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 241.7933288930372,
            "unit": "iter/sec",
            "range": "stddev: 0.0005023179444620731",
            "extra": "mean: 4.135763400000059 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7422.279456349168,
            "unit": "iter/sec",
            "range": "stddev: 0.00001084786970258211",
            "extra": "mean: 134.72949999808748 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 166.98300762539924,
            "unit": "iter/sec",
            "range": "stddev: 0.00044867518478352653",
            "extra": "mean: 5.988633300002277 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.070951983156949,
            "unit": "iter/sec",
            "range": "stddev: 0.06587116138007511",
            "extra": "mean: 90.32646889999825 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 13.665614555101861,
            "unit": "iter/sec",
            "range": "stddev: 0.05101941684768445",
            "extra": "mean: 73.17636509999943 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 48.1291976330934,
            "unit": "iter/sec",
            "range": "stddev: 0.001578351526788846",
            "extra": "mean: 20.777408499999694 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 33.25391832083671,
            "unit": "iter/sec",
            "range": "stddev: 0.0009190472582099114",
            "extra": "mean: 30.071644199998104 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "56703624+kaiser-dan@users.noreply.github.com",
            "name": "Daniel Kaiser",
            "username": "kaiser-dan"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a962e0ed4dda402c7a2c15c4a666a060a3c85ebb",
          "message": "Merge pull request #682 from GavinAnderberg/patch-1\n\nUpdate hypergraph_matrix.py",
          "timestamp": "2026-02-26T10:22:15-05:00",
          "tree_id": "fc677a0fa6a98fe5c3697fef767e899db869386b",
          "url": "https://github.com/xgi-org/xgi/commit/a962e0ed4dda402c7a2c15c4a666a060a3c85ebb"
        },
        "date": 1772119403145,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 88.35013838367747,
            "unit": "iter/sec",
            "range": "stddev: 0.0004629432612229941",
            "extra": "mean: 11.318601400003558 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 63.756674335580264,
            "unit": "iter/sec",
            "range": "stddev: 0.000304189187154274",
            "extra": "mean: 15.684632399998577 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 45.560640447018834,
            "unit": "iter/sec",
            "range": "stddev: 0.0009318300051915803",
            "extra": "mean: 21.94876959999874 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 26.012953852717253,
            "unit": "iter/sec",
            "range": "stddev: 0.04570729968482383",
            "extra": "mean: 38.442385500005116 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 16.33495048580841,
            "unit": "iter/sec",
            "range": "stddev: 0.042495355928256304",
            "extra": "mean: 61.21842860000015 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1082.814872554526,
            "unit": "iter/sec",
            "range": "stddev: 0.00009614860658083931",
            "extra": "mean: 923.5188999952015 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 45.95308250934464,
            "unit": "iter/sec",
            "range": "stddev: 0.04478806124171485",
            "extra": "mean: 21.761325799997167 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 12982.865213979472,
            "unit": "iter/sec",
            "range": "stddev: 0.00000555819265985313",
            "extra": "mean: 77.02460000302835 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 234.03500929711413,
            "unit": "iter/sec",
            "range": "stddev: 0.00041620859132510607",
            "extra": "mean: 4.27286499999866 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 8669.76350617182,
            "unit": "iter/sec",
            "range": "stddev: 0.000012547551853684993",
            "extra": "mean: 115.34340000025622 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 7994.9088419081745,
            "unit": "iter/sec",
            "range": "stddev: 0.000010863277412307121",
            "extra": "mean: 125.07960000220919 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 221.01709947429566,
            "unit": "iter/sec",
            "range": "stddev: 0.0001921133155650457",
            "extra": "mean: 4.524536799996781 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 6530.590920505436,
            "unit": "iter/sec",
            "range": "stddev: 0.000017542556334897115",
            "extra": "mean: 153.12550000032843 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 162.05182239018282,
            "unit": "iter/sec",
            "range": "stddev: 0.0005305639980566682",
            "extra": "mean: 6.17086550000181 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 12.895565291567486,
            "unit": "iter/sec",
            "range": "stddev: 0.05517268585551074",
            "extra": "mean: 77.54603829999667 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 13.465596044415685,
            "unit": "iter/sec",
            "range": "stddev: 0.05408011439741986",
            "extra": "mean: 74.2633297999987 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 54.76482270990259,
            "unit": "iter/sec",
            "range": "stddev: 0.00019270356033395945",
            "extra": "mean: 18.259896599997205 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 33.7622227264805,
            "unit": "iter/sec",
            "range": "stddev: 0.0019203461324878398",
            "extra": "mean: 29.618902999999364 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "56703624+kaiser-dan@users.noreply.github.com",
            "name": "Daniel Kaiser",
            "username": "kaiser-dan"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc32ef677b8d69964615873ed9ff7fd970d01feb",
          "message": "Merge pull request #676 from xgi-org/speedup-imports\n\nSpeedup imports",
          "timestamp": "2026-02-26T10:26:48-05:00",
          "tree_id": "73308a30c017021963bb3c439963545798cdbc76",
          "url": "https://github.com/xgi-org/xgi/commit/cc32ef677b8d69964615873ed9ff7fd970d01feb"
        },
        "date": 1772119667444,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 92.1670649342681,
            "unit": "iter/sec",
            "range": "stddev: 0.00026665771088099687",
            "extra": "mean: 10.849862700013091 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 63.52031087350527,
            "unit": "iter/sec",
            "range": "stddev: 0.000568067440342237",
            "extra": "mean: 15.742995999994493 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.854629505138032,
            "unit": "iter/sec",
            "range": "stddev: 0.04126443066359366",
            "extra": "mean: 34.6564838000063 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 41.612293962727,
            "unit": "iter/sec",
            "range": "stddev: 0.0005142000787059516",
            "extra": "mean: 24.031359600019186 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 16.910537416172115,
            "unit": "iter/sec",
            "range": "stddev: 0.03653154910882297",
            "extra": "mean: 59.13472619998856 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1138.9499587465507,
            "unit": "iter/sec",
            "range": "stddev: 0.000029644172029703345",
            "extra": "mean: 878.0017000049156 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 129.91157334900322,
            "unit": "iter/sec",
            "range": "stddev: 0.000569676091059222",
            "extra": "mean: 7.697543600011159 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 12459.692896150838,
            "unit": "iter/sec",
            "range": "stddev: 0.000009742836062662846",
            "extra": "mean: 80.25879998285745 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 249.03461730625548,
            "unit": "iter/sec",
            "range": "stddev: 0.00029168430942461707",
            "extra": "mean: 4.015505999996094 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10592.423662500909,
            "unit": "iter/sec",
            "range": "stddev: 0.000011958743004173859",
            "extra": "mean: 94.40710000490071 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8664.287453153314,
            "unit": "iter/sec",
            "range": "stddev: 0.000009210633738774017",
            "extra": "mean: 115.41630000238001 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 226.454121357326,
            "unit": "iter/sec",
            "range": "stddev: 0.00017614278632188592",
            "extra": "mean: 4.415905500002282 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7511.996659007351,
            "unit": "iter/sec",
            "range": "stddev: 0.000007492586211302815",
            "extra": "mean: 133.12039999391345 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 154.8828011142456,
            "unit": "iter/sec",
            "range": "stddev: 0.0011357482360260182",
            "extra": "mean: 6.456494799977008 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 10.803650863475092,
            "unit": "iter/sec",
            "range": "stddev: 0.06762311969918099",
            "extra": "mean: 92.56130290000328 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.537732393713757,
            "unit": "iter/sec",
            "range": "stddev: 0.06699173384609329",
            "extra": "mean: 86.67214369999101 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 53.82598491834077,
            "unit": "iter/sec",
            "range": "stddev: 0.0015412838100435002",
            "extra": "mean: 18.578387400009433 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.86742152813564,
            "unit": "iter/sec",
            "range": "stddev: 0.0012249226354787307",
            "extra": "mean: 30.425264699999843 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "56703624+kaiser-dan@users.noreply.github.com",
            "name": "Daniel Kaiser",
            "username": "kaiser-dan"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c71268524fcc1b1baec0df86d681e6a4f77d36f4",
          "message": "Merge pull request #686 from xgi-org/fix-test-collection\n\nFix slow test collection and matplotlib GUI popups",
          "timestamp": "2026-03-01T17:52:02-05:00",
          "tree_id": "debdb060079da77a0ac1849ece6ced2fab3844c4",
          "url": "https://github.com/xgi-org/xgi/commit/c71268524fcc1b1baec0df86d681e6a4f77d36f4"
        },
        "date": 1772405579325,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 97.40817022523437,
            "unit": "iter/sec",
            "range": "stddev: 0.00009194800552431147",
            "extra": "mean: 10.26607929999841 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 64.54502021612727,
            "unit": "iter/sec",
            "range": "stddev: 0.0003117102040207927",
            "extra": "mean: 15.493062000004443 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 29.292197230619276,
            "unit": "iter/sec",
            "range": "stddev: 0.04024476559488981",
            "extra": "mean: 34.13878420000174 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 42.90690193000816,
            "unit": "iter/sec",
            "range": "stddev: 0.0006612711578905366",
            "extra": "mean: 23.306273700004 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 17.757293090743236,
            "unit": "iter/sec",
            "range": "stddev: 0.03366696253673715",
            "extra": "mean: 56.31488959999729 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1269.9515742021867,
            "unit": "iter/sec",
            "range": "stddev: 0.000011089728180120255",
            "extra": "mean: 787.4316000027193 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 129.68118606615323,
            "unit": "iter/sec",
            "range": "stddev: 0.000589318584802235",
            "extra": "mean: 7.711218800002939 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 14440.078727808026,
            "unit": "iter/sec",
            "range": "stddev: 0.00000463963325085366",
            "extra": "mean: 69.25169999760783 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 244.98009451011018,
            "unit": "iter/sec",
            "range": "stddev: 0.0005817784901816937",
            "extra": "mean: 4.0819642999963435 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10262.251846252371,
            "unit": "iter/sec",
            "range": "stddev: 0.000010793689731421091",
            "extra": "mean: 97.44449999686822 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8392.634288174271,
            "unit": "iter/sec",
            "range": "stddev: 0.000008332731174494046",
            "extra": "mean: 119.15210000381649 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 251.46373899151945,
            "unit": "iter/sec",
            "range": "stddev: 0.0003971023827776866",
            "extra": "mean: 3.976716500002908 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8827.231656529188,
            "unit": "iter/sec",
            "range": "stddev: 0.000004907561257822254",
            "extra": "mean: 113.2858000005399 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 190.1986815427071,
            "unit": "iter/sec",
            "range": "stddev: 0.000301338980919822",
            "extra": "mean: 5.257660000000897 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.451487359831885,
            "unit": "iter/sec",
            "range": "stddev: 0.06308425815450662",
            "extra": "mean: 87.32490099999382 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.61224512316725,
            "unit": "iter/sec",
            "range": "stddev: 0.06846871169640889",
            "extra": "mean: 86.11599129998808 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 52.38854407972239,
            "unit": "iter/sec",
            "range": "stddev: 0.0011784162586563798",
            "extra": "mean: 19.088142599997582 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 33.25062451072892,
            "unit": "iter/sec",
            "range": "stddev: 0.0013758222978400645",
            "extra": "mean: 30.074623100006193 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "56703624+kaiser-dan@users.noreply.github.com",
            "name": "Daniel Kaiser",
            "username": "kaiser-dan"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab72705ad798d76d75e63dada67c5e54095c9bcc",
          "message": "Merge pull request #690 from xgi-org/dev\n\nPatch v0.10.1",
          "timestamp": "2026-03-02T11:24:23-05:00",
          "tree_id": "fbd21624c07e763913062a9d7d2fefeffd992bc6",
          "url": "https://github.com/xgi-org/xgi/commit/ab72705ad798d76d75e63dada67c5e54095c9bcc"
        },
        "date": 1772468723793,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 95.47861040430065,
            "unit": "iter/sec",
            "range": "stddev: 0.00019431974453266095",
            "extra": "mean: 10.473550000000387 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 63.66104253399423,
            "unit": "iter/sec",
            "range": "stddev: 0.0003315299942206604",
            "extra": "mean: 15.708193899997982 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.445110904544737,
            "unit": "iter/sec",
            "range": "stddev: 0.04147436274340494",
            "extra": "mean: 35.15542629999828 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 42.352486659545924,
            "unit": "iter/sec",
            "range": "stddev: 0.000549412160760233",
            "extra": "mean: 23.61136450000174 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 17.45957581356394,
            "unit": "iter/sec",
            "range": "stddev: 0.03472537733737153",
            "extra": "mean: 57.275160100002154 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1187.7704776068786,
            "unit": "iter/sec",
            "range": "stddev: 0.0000654986665140517",
            "extra": "mean: 841.9135000011124 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 132.06036125194274,
            "unit": "iter/sec",
            "range": "stddev: 0.0006049949962175699",
            "extra": "mean: 7.572294899998155 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 13785.212603154334,
            "unit": "iter/sec",
            "range": "stddev: 0.000007433111015375919",
            "extra": "mean: 72.54149999624815 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 254.2925665985377,
            "unit": "iter/sec",
            "range": "stddev: 0.00013656635319751246",
            "extra": "mean: 3.932478299999787 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9976.555095452179,
            "unit": "iter/sec",
            "range": "stddev: 0.000008893705464717323",
            "extra": "mean: 100.23500000073682 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9278.486344901501,
            "unit": "iter/sec",
            "range": "stddev: 0.000007773427914238576",
            "extra": "mean: 107.7761999994209 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 249.6644322779894,
            "unit": "iter/sec",
            "range": "stddev: 0.00020185022073096972",
            "extra": "mean: 4.0053763000031495 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8243.370681196462,
            "unit": "iter/sec",
            "range": "stddev: 0.000006373232500510308",
            "extra": "mean: 121.30960000149571 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 185.88390557481364,
            "unit": "iter/sec",
            "range": "stddev: 0.00021061923090998392",
            "extra": "mean: 5.379701899998679 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.344092387432047,
            "unit": "iter/sec",
            "range": "stddev: 0.06428057600615712",
            "extra": "mean: 88.15160929999877 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.505642189742565,
            "unit": "iter/sec",
            "range": "stddev: 0.06884859901841679",
            "extra": "mean: 86.91387960000299 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 54.36260917125306,
            "unit": "iter/sec",
            "range": "stddev: 0.0011937730052799592",
            "extra": "mean: 18.39499640000355 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 34.43640852102842,
            "unit": "iter/sec",
            "range": "stddev: 0.0013147055387996989",
            "extra": "mean: 29.03903290000045 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leo@leotrs.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a833e8145f240b8fda54951b78e4f59949d67be3",
          "message": "fix: update ReadTheDocs OS from ubuntu-20.04 to ubuntu-24.04 (#703)\n\nubuntu-20.04 has been deprecated by ReadTheDocs, causing build failures.\n\nCloses #702\n\nCo-authored-by: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-04-02T09:29:10-04:00",
          "tree_id": "55275e470d9343fe84c9dd1d5b8fd855c0e3d5a8",
          "url": "https://github.com/xgi-org/xgi/commit/a833e8145f240b8fda54951b78e4f59949d67be3"
        },
        "date": 1775136611358,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 96.98135824335586,
            "unit": "iter/sec",
            "range": "stddev: 0.00023373822295600218",
            "extra": "mean: 10.311259999996025 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 64.85326307181973,
            "unit": "iter/sec",
            "range": "stddev: 0.000311417848168664",
            "extra": "mean: 15.419424600001719 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.78353418814125,
            "unit": "iter/sec",
            "range": "stddev: 0.04299799444826994",
            "extra": "mean: 34.74208530000453 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 28.096103429801985,
            "unit": "iter/sec",
            "range": "stddev: 0.03922781676630671",
            "extra": "mean: 35.592124100001854 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 17.752516971828083,
            "unit": "iter/sec",
            "range": "stddev: 0.035846981262341426",
            "extra": "mean: 56.33004049999926 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1245.261933995209,
            "unit": "iter/sec",
            "range": "stddev: 0.00003132145683183031",
            "extra": "mean: 803.0439000023648 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 125.9052175953028,
            "unit": "iter/sec",
            "range": "stddev: 0.001324073113896468",
            "extra": "mean: 7.942482600000744 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 14948.889745854285,
            "unit": "iter/sec",
            "range": "stddev: 0.0000038686764956887605",
            "extra": "mean: 66.89460000046665 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 258.3111682978698,
            "unit": "iter/sec",
            "range": "stddev: 0.00008393171131337103",
            "extra": "mean: 3.8712998999983483 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9279.545376619822,
            "unit": "iter/sec",
            "range": "stddev: 0.00000777832181929213",
            "extra": "mean: 107.76389999875846 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9190.416234104205,
            "unit": "iter/sec",
            "range": "stddev: 0.000008491934802012992",
            "extra": "mean: 108.80899999818894 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 257.28372145040674,
            "unit": "iter/sec",
            "range": "stddev: 0.00039406617784061137",
            "extra": "mean: 3.8867597000020737 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 9167.457359524598,
            "unit": "iter/sec",
            "range": "stddev: 0.000004241421254674178",
            "extra": "mean: 109.08150000403793 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 195.36644326969503,
            "unit": "iter/sec",
            "range": "stddev: 0.0002189055834107803",
            "extra": "mean: 5.118586300000061 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.932943525515821,
            "unit": "iter/sec",
            "range": "stddev: 0.05969396472165869",
            "extra": "mean: 83.80162009999736 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 12.01603864790613,
            "unit": "iter/sec",
            "range": "stddev: 0.06342505018258002",
            "extra": "mean: 83.22210249999955 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 52.96081402889879,
            "unit": "iter/sec",
            "range": "stddev: 0.0010644275291306516",
            "extra": "mean: 18.881884999998988 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 33.82886543272868,
            "unit": "iter/sec",
            "range": "stddev: 0.001294815819782992",
            "extra": "mean: 29.56055389999932 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dleonardotn@gmail.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "50db7145afee387ef4df49aac802d6132b96f2ce",
          "message": "Merge pull request #699 from xgi-org/stats-discoverability\n\nfeat: make built-in stats discoverable in dir() and IDE autocomplete",
          "timestamp": "2026-04-03T14:57:33+02:00",
          "tree_id": "018f5203424a8d07d1142426804cd24fed17ec4f",
          "url": "https://github.com/xgi-org/xgi/commit/50db7145afee387ef4df49aac802d6132b96f2ce"
        },
        "date": 1775221115756,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 92.62621333508534,
            "unit": "iter/sec",
            "range": "stddev: 0.0001386080572445198",
            "extra": "mean: 10.796079899999711 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 63.09492002923249,
            "unit": "iter/sec",
            "range": "stddev: 0.00034260876767670334",
            "extra": "mean: 15.849136500001748 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 26.418839633839525,
            "unit": "iter/sec",
            "range": "stddev: 0.05041109477291273",
            "extra": "mean: 37.851775999999404 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 26.102540646420035,
            "unit": "iter/sec",
            "range": "stddev: 0.04413536244851166",
            "extra": "mean: 38.310446999999215 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 16.47060899213794,
            "unit": "iter/sec",
            "range": "stddev: 0.041674420673498566",
            "extra": "mean: 60.714209199996105 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1145.896584435533,
            "unit": "iter/sec",
            "range": "stddev: 0.00006092408837436747",
            "extra": "mean: 872.6791000015055 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 125.10269367362429,
            "unit": "iter/sec",
            "range": "stddev: 0.0007533569882582077",
            "extra": "mean: 7.993433000002881 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 11784.656613206174,
            "unit": "iter/sec",
            "range": "stddev: 0.00001383769604105292",
            "extra": "mean: 84.85609999695498 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 244.37400336645757,
            "unit": "iter/sec",
            "range": "stddev: 0.0003804405280022941",
            "extra": "mean: 4.09208829999983 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 8706.925750082124,
            "unit": "iter/sec",
            "range": "stddev: 0.000015187859479928717",
            "extra": "mean: 114.85109999824772 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8087.506823748098,
            "unit": "iter/sec",
            "range": "stddev: 0.000008964360093821016",
            "extra": "mean: 123.64750000131151 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 228.30966827531412,
            "unit": "iter/sec",
            "range": "stddev: 0.00012777712861937696",
            "extra": "mean: 4.380015999997511 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7243.516147664528,
            "unit": "iter/sec",
            "range": "stddev: 0.000010345971974351203",
            "extra": "mean: 138.0544999989297 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 175.0148915795283,
            "unit": "iter/sec",
            "range": "stddev: 0.00006585010891194548",
            "extra": "mean: 5.713799500001926 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 10.92034789756032,
            "unit": "iter/sec",
            "range": "stddev: 0.0686325489109287",
            "extra": "mean: 91.57217420000023 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.048225922670454,
            "unit": "iter/sec",
            "range": "stddev: 0.07316418452536533",
            "extra": "mean: 90.51226930000098 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 52.86582575183515,
            "unit": "iter/sec",
            "range": "stddev: 0.0014318847266099203",
            "extra": "mean: 18.915811599997312 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 34.17354308694336,
            "unit": "iter/sec",
            "range": "stddev: 0.0011850505361516747",
            "extra": "mean: 29.26240329999814 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jbd7qp@virginia.edu",
            "name": "Rudra Dave",
            "username": "jbd7qp"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "47b49abdd5e582e81cd9f0ee876236f5dc362351",
          "message": "Update using-xgi.rst (#698)\n\n* Update using-xgi.rst\n\n* Fix issues with PR\n\n---------\n\nCo-authored-by: Nicholas Landry <nicholas.landry.91@gmail.com>",
          "timestamp": "2026-04-26T12:57:39-04:00",
          "tree_id": "1dabc9650d9ac88ff26e5cee8d81198fee68a1ca",
          "url": "https://github.com/xgi-org/xgi/commit/47b49abdd5e582e81cd9f0ee876236f5dc362351"
        },
        "date": 1777222717170,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 66.64380206675033,
            "unit": "iter/sec",
            "range": "stddev: 0.0012291949551064716",
            "extra": "mean: 15.005146300002536 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 61.748533087946036,
            "unit": "iter/sec",
            "range": "stddev: 0.00032176961187994777",
            "extra": "mean: 16.194716700002232 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 22.899225352409786,
            "unit": "iter/sec",
            "range": "stddev: 0.06409866674566167",
            "extra": "mean: 43.6695995000008 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 23.35612045197897,
            "unit": "iter/sec",
            "range": "stddev: 0.05696220388023025",
            "extra": "mean: 42.8153297999998 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 16.05066960127189,
            "unit": "iter/sec",
            "range": "stddev: 0.050633109347858536",
            "extra": "mean: 62.30269670000297 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 861.5792765341666,
            "unit": "iter/sec",
            "range": "stddev: 0.00008603598564959193",
            "extra": "mean: 1.1606593000038856 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 122.0095222087079,
            "unit": "iter/sec",
            "range": "stddev: 0.0011497166131917026",
            "extra": "mean: 8.196081600003424 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 10543.040381105113,
            "unit": "iter/sec",
            "range": "stddev: 0.000007810655885613065",
            "extra": "mean: 94.8492999981454 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 220.43161215030264,
            "unit": "iter/sec",
            "range": "stddev: 0.0010342626218270575",
            "extra": "mean: 4.536554400002046 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 8298.830943870837,
            "unit": "iter/sec",
            "range": "stddev: 0.000009940072795723649",
            "extra": "mean: 120.49889999730112 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 7713.394927207032,
            "unit": "iter/sec",
            "range": "stddev: 0.000009717147956413875",
            "extra": "mean: 129.6446000026208 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 213.48944136740397,
            "unit": "iter/sec",
            "range": "stddev: 0.00018493704685189412",
            "extra": "mean: 4.684072399997774 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7066.548514132167,
            "unit": "iter/sec",
            "range": "stddev: 0.000007940594014030306",
            "extra": "mean: 141.51179999686292 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 158.3557930675135,
            "unit": "iter/sec",
            "range": "stddev: 0.0002962805707696353",
            "extra": "mean: 6.31489369999656 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 10.548768788319387,
            "unit": "iter/sec",
            "range": "stddev: 0.07839530615923204",
            "extra": "mean: 94.7977930000036 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 10.431425177400383,
            "unit": "iter/sec",
            "range": "stddev: 0.08750607749943959",
            "extra": "mean: 95.86417800000078 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 60.097822788698835,
            "unit": "iter/sec",
            "range": "stddev: 0.001456190166667805",
            "extra": "mean: 16.639537899999368 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 36.51471633442028,
            "unit": "iter/sec",
            "range": "stddev: 0.0016356117666304717",
            "extra": "mean: 27.38621850000129 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "53163bd96aa072bf133be9e46c0f11c24e9b0b80",
          "message": "Add missing link to paper",
          "timestamp": "2026-04-26T14:19:37-04:00",
          "tree_id": "3d9f30bc2ef704721d4b062fa26e6584e6fce722",
          "url": "https://github.com/xgi-org/xgi/commit/53163bd96aa072bf133be9e46c0f11c24e9b0b80"
        },
        "date": 1777227628691,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 96.25735427845503,
            "unit": "iter/sec",
            "range": "stddev: 0.000282046360539275",
            "extra": "mean: 10.388816599999018 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 64.61283443628744,
            "unit": "iter/sec",
            "range": "stddev: 0.00037891132393198996",
            "extra": "mean: 15.476801299996623 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.769209240570063,
            "unit": "iter/sec",
            "range": "stddev: 0.04245085883952028",
            "extra": "mean: 34.75938429999701 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 28.37903364259411,
            "unit": "iter/sec",
            "range": "stddev: 0.039986877490830734",
            "extra": "mean: 35.237281600001324 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 18.329314609716565,
            "unit": "iter/sec",
            "range": "stddev: 0.033127491227826794",
            "extra": "mean: 54.55741370001306 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1183.434753688495,
            "unit": "iter/sec",
            "range": "stddev: 0.00015037760016007915",
            "extra": "mean: 844.9980000023061 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 137.53169366305306,
            "unit": "iter/sec",
            "range": "stddev: 0.0005888251431070734",
            "extra": "mean: 7.2710513000004084 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 15542.624092982102,
            "unit": "iter/sec",
            "range": "stddev: 0.000004238316568253118",
            "extra": "mean: 64.33919999722093 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 258.9757431664638,
            "unit": "iter/sec",
            "range": "stddev: 0.00006131997590064915",
            "extra": "mean: 3.861365500000602 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 11177.155681839617,
            "unit": "iter/sec",
            "range": "stddev: 0.000012825558749013068",
            "extra": "mean: 89.46820000232947 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9694.140183245589,
            "unit": "iter/sec",
            "range": "stddev: 0.000011361320889274469",
            "extra": "mean: 103.15509999827555 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 275.6056302809182,
            "unit": "iter/sec",
            "range": "stddev: 0.00015129464632240253",
            "extra": "mean: 3.628372900004706 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8105.658884362225,
            "unit": "iter/sec",
            "range": "stddev: 0.00002309670000001525",
            "extra": "mean: 123.37060000504606 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 190.97536370041513,
            "unit": "iter/sec",
            "range": "stddev: 0.00031767707177935334",
            "extra": "mean: 5.236277500006281 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.787446390340204,
            "unit": "iter/sec",
            "range": "stddev: 0.06283375089782074",
            "extra": "mean: 84.83601679999992 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.451685746660475,
            "unit": "iter/sec",
            "range": "stddev: 0.06885582159109557",
            "extra": "mean: 87.32338819999654 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 51.28480014733296,
            "unit": "iter/sec",
            "range": "stddev: 0.0014702719709290284",
            "extra": "mean: 19.498954800002366 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.685522831488164,
            "unit": "iter/sec",
            "range": "stddev: 0.0022725199843936406",
            "extra": "mean: 30.5945847999908 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dleonardotn@gmail.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fa7de97664fb25b7d3336b01b2c31a2242f840ae",
          "message": "Merge pull request #708 from xgi-org/stats-docstring-forwarding\n\nfeat: forward stat function docstrings to stat objects",
          "timestamp": "2026-04-27T09:40:22+02:00",
          "tree_id": "667570389622a5fa9f08f05732fae9fee2c72a01",
          "url": "https://github.com/xgi-org/xgi/commit/fa7de97664fb25b7d3336b01b2c31a2242f840ae"
        },
        "date": 1777275682407,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 95.20518144677405,
            "unit": "iter/sec",
            "range": "stddev: 0.00043335977798058677",
            "extra": "mean: 10.503630000002318 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 63.46100587725808,
            "unit": "iter/sec",
            "range": "stddev: 0.0003523466473755242",
            "extra": "mean: 15.75770799999816 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.4043387502463,
            "unit": "iter/sec",
            "range": "stddev: 0.04346683552495536",
            "extra": "mean: 35.205889099999865 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 27.83151835235294,
            "unit": "iter/sec",
            "range": "stddev: 0.041482392683335305",
            "extra": "mean: 35.930486699999165 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 16.97212065435768,
            "unit": "iter/sec",
            "range": "stddev: 0.03572295265141721",
            "extra": "mean: 58.92015619999995 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1201.2541573862568,
            "unit": "iter/sec",
            "range": "stddev: 0.00005960183727502313",
            "extra": "mean: 832.463300002928 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 136.10587719743276,
            "unit": "iter/sec",
            "range": "stddev: 0.0005856501849063392",
            "extra": "mean: 7.347221299998807 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 14827.951281878477,
            "unit": "iter/sec",
            "range": "stddev: 0.000009944783320100136",
            "extra": "mean: 67.4401999972929 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 259.62273493458275,
            "unit": "iter/sec",
            "range": "stddev: 0.00004815829583529198",
            "extra": "mean: 3.851742799997737 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9755.412302703151,
            "unit": "iter/sec",
            "range": "stddev: 0.000014644894111555845",
            "extra": "mean: 102.50720000044566 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9319.647120896452,
            "unit": "iter/sec",
            "range": "stddev: 0.000012382577380077481",
            "extra": "mean: 107.30019999982687 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 249.62339941792303,
            "unit": "iter/sec",
            "range": "stddev: 0.0005129064530420028",
            "extra": "mean: 4.006034699999361 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8236.038267895372,
            "unit": "iter/sec",
            "range": "stddev: 0.000014412029674078106",
            "extra": "mean: 121.41760000048407 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 185.5195635853013,
            "unit": "iter/sec",
            "range": "stddev: 0.00038203546250213335",
            "extra": "mean: 5.39026709999888 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.442857109868967,
            "unit": "iter/sec",
            "range": "stddev: 0.06709660099193965",
            "extra": "mean: 87.3907618000004 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.452976727203758,
            "unit": "iter/sec",
            "range": "stddev: 0.07226125293771617",
            "extra": "mean: 87.31354510000386 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 51.10238081443339,
            "unit": "iter/sec",
            "range": "stddev: 0.0013776720257794005",
            "extra": "mean: 19.568559900002924 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 33.41587388341152,
            "unit": "iter/sec",
            "range": "stddev: 0.0016320608808190807",
            "extra": "mean: 29.9258970000011 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dleonardotn@gmail.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "285693d728310d9865289be9896b00488fe72942",
          "message": "Merge pull request #701 from xgi-org/docs-quick-wins\n\ndocs: introduce stats earlier, add cheat sheet, link quickstart",
          "timestamp": "2026-04-27T09:40:25+02:00",
          "tree_id": "cab4c699f7ac94a690be7b1e9bf8acaf0da60ebc",
          "url": "https://github.com/xgi-org/xgi/commit/285693d728310d9865289be9896b00488fe72942"
        },
        "date": 1777275690081,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 94.4347745859279,
            "unit": "iter/sec",
            "range": "stddev: 0.0002113912864262578",
            "extra": "mean: 10.58931949999078 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 63.74057768452442,
            "unit": "iter/sec",
            "range": "stddev: 0.00039581434069117045",
            "extra": "mean: 15.688593300006916 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.227739232238438,
            "unit": "iter/sec",
            "range": "stddev: 0.04414285569064274",
            "extra": "mean: 35.42614559999606 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 27.863214209722504,
            "unit": "iter/sec",
            "range": "stddev: 0.04081421374739969",
            "extra": "mean: 35.88961390000236 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 17.783374118670476,
            "unit": "iter/sec",
            "range": "stddev: 0.037088501053681056",
            "extra": "mean: 56.232298400004765 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1182.7961822124582,
            "unit": "iter/sec",
            "range": "stddev: 0.000026453193974427692",
            "extra": "mean: 845.4542000038145 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 132.99156451792297,
            "unit": "iter/sec",
            "range": "stddev: 0.0006028573212479595",
            "extra": "mean: 7.519273900001622 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 13814.36804854415,
            "unit": "iter/sec",
            "range": "stddev: 0.000003674880200395887",
            "extra": "mean: 72.38839999672564 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 253.39417057075937,
            "unit": "iter/sec",
            "range": "stddev: 0.00020442766699303936",
            "extra": "mean: 3.9464207000008855 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9753.147828840229,
            "unit": "iter/sec",
            "range": "stddev: 0.000011592214069240816",
            "extra": "mean: 102.53099999602 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8310.520953367322,
            "unit": "iter/sec",
            "range": "stddev: 0.00001748382312309325",
            "extra": "mean: 120.32939999926384 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 240.89165758009062,
            "unit": "iter/sec",
            "range": "stddev: 0.0003794379714367995",
            "extra": "mean: 4.151243799995541 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8143.727009313875,
            "unit": "iter/sec",
            "range": "stddev: 0.0000054992418088871466",
            "extra": "mean: 122.79389999889645 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 180.4367059069754,
            "unit": "iter/sec",
            "range": "stddev: 0.00018963319028742178",
            "extra": "mean: 5.542109600003187 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.416124434623566,
            "unit": "iter/sec",
            "range": "stddev: 0.06347843834297913",
            "extra": "mean: 87.59540120000224 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.511859296418876,
            "unit": "iter/sec",
            "range": "stddev: 0.06812429875761578",
            "extra": "mean: 86.8669408000045 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 51.146921378049804,
            "unit": "iter/sec",
            "range": "stddev: 0.001326962358728392",
            "extra": "mean: 19.551518900004794 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 33.4763439398832,
            "unit": "iter/sec",
            "range": "stddev: 0.0018673381586301217",
            "extra": "mean: 29.871840299998098 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dleonardotn@gmail.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fbcda0cfc2fdbf333f0bdc51973e5ccd58504715",
          "message": "Merge pull request #700 from xgi-org/stats-type-stubs\n\nfeat: add type stubs for stats on view classes",
          "timestamp": "2026-04-27T09:40:28+02:00",
          "tree_id": "0736c2c3c7728022dd8323478102f02daa4b0110",
          "url": "https://github.com/xgi-org/xgi/commit/fbcda0cfc2fdbf333f0bdc51973e5ccd58504715"
        },
        "date": 1777275787956,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 89.37189512543335,
            "unit": "iter/sec",
            "range": "stddev: 0.0003118549004605132",
            "extra": "mean: 11.189199899996538 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 63.04716745217328,
            "unit": "iter/sec",
            "range": "stddev: 0.0003039789480355046",
            "extra": "mean: 15.861140799998452 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 26.47702655260318,
            "unit": "iter/sec",
            "range": "stddev: 0.04594230355620649",
            "extra": "mean: 37.76859150000291 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 26.373671701560575,
            "unit": "iter/sec",
            "range": "stddev: 0.044948427031218166",
            "extra": "mean: 37.91660150000382 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 15.97568817217729,
            "unit": "iter/sec",
            "range": "stddev: 0.04002771280419286",
            "extra": "mean: 62.595112600004654 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1092.5105126846463,
            "unit": "iter/sec",
            "range": "stddev: 0.00003640542463922005",
            "extra": "mean: 915.3229999981249 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 124.16113015632754,
            "unit": "iter/sec",
            "range": "stddev: 0.0013236558573638203",
            "extra": "mean: 8.054050399999824 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 13677.982004124518,
            "unit": "iter/sec",
            "range": "stddev: 0.000007158467181772919",
            "extra": "mean: 73.1102000059991 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 257.8236323407123,
            "unit": "iter/sec",
            "range": "stddev: 0.00006141282372181485",
            "extra": "mean: 3.8786204000047064 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10667.63386471119,
            "unit": "iter/sec",
            "range": "stddev: 0.000013084615112999709",
            "extra": "mean: 93.74150000667214 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 10008.59738521298,
            "unit": "iter/sec",
            "range": "stddev: 0.000005107752000139404",
            "extra": "mean: 99.9140999994097 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 276.28960521679505,
            "unit": "iter/sec",
            "range": "stddev: 0.00013558573011811784",
            "extra": "mean: 3.619390600002248 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8570.625381041891,
            "unit": "iter/sec",
            "range": "stddev: 0.000012073778277138739",
            "extra": "mean: 116.67760000477756 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 194.2559185359713,
            "unit": "iter/sec",
            "range": "stddev: 0.00021725901939854196",
            "extra": "mean: 5.147848299998259 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.107332075859942,
            "unit": "iter/sec",
            "range": "stddev: 0.06790435872703712",
            "extra": "mean: 90.03062060000389 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 10.448733808958929,
            "unit": "iter/sec",
            "range": "stddev: 0.07861976378508963",
            "extra": "mean: 95.705376199993 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 49.52966751549798,
            "unit": "iter/sec",
            "range": "stddev: 0.0017587548656781686",
            "extra": "mean: 20.18991950000668 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.56471169954848,
            "unit": "iter/sec",
            "range": "stddev: 0.0017555580750061102",
            "extra": "mean: 30.708087000010664 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8164bca1ce6b8b5c613223c33365dc61e432f28",
          "message": "docs: automated the generation of the \"Using XGI\" page (#710)\n\n* docs: automated the generation of the \"Using XGI\" page\n\n* Response to review: added docs and fixed formatting\n\n* docs: change reverse-alphabetical to alphabetical\n\n* response to review\n\n* Update generate_using_xgi.py",
          "timestamp": "2026-04-29T17:57:15-04:00",
          "tree_id": "0b8b036be1548d4318351fad94f29b4d9ebf8c8b",
          "url": "https://github.com/xgi-org/xgi/commit/b8164bca1ce6b8b5c613223c33365dc61e432f28"
        },
        "date": 1777499898685,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 93.82187899382423,
            "unit": "iter/sec",
            "range": "stddev: 0.00029392878819118435",
            "extra": "mean: 10.658494700003018 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 63.82062259263848,
            "unit": "iter/sec",
            "range": "stddev: 0.00040934534538259495",
            "extra": "mean: 15.668916399999944 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.16866296807394,
            "unit": "iter/sec",
            "range": "stddev: 0.04480088195203021",
            "extra": "mean: 35.50044250000042 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 28.07019631888242,
            "unit": "iter/sec",
            "range": "stddev: 0.03989058056732139",
            "extra": "mean: 35.62497350000058 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 16.981689142160576,
            "unit": "iter/sec",
            "range": "stddev: 0.03499451612000799",
            "extra": "mean: 58.8869571000032 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1251.051039255897,
            "unit": "iter/sec",
            "range": "stddev: 0.000013814509893588429",
            "extra": "mean: 799.3278999990139 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 136.57112328427138,
            "unit": "iter/sec",
            "range": "stddev: 0.0005487202580852464",
            "extra": "mean: 7.322192099998404 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 14936.609030944515,
            "unit": "iter/sec",
            "range": "stddev: 0.000004321024806961068",
            "extra": "mean: 66.94960000146466 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 260.423150117995,
            "unit": "iter/sec",
            "range": "stddev: 0.00012193203017496155",
            "extra": "mean: 3.8399044000001936 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9626.27897186824,
            "unit": "iter/sec",
            "range": "stddev: 0.000013904385279410327",
            "extra": "mean: 103.88229999591658 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8862.498338266736,
            "unit": "iter/sec",
            "range": "stddev: 0.000006818624005664239",
            "extra": "mean: 112.83500000018876 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 264.4874522788777,
            "unit": "iter/sec",
            "range": "stddev: 0.00032344247589357244",
            "extra": "mean: 3.7808976999997412 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7767.424663847781,
            "unit": "iter/sec",
            "range": "stddev: 0.000013686775081268475",
            "extra": "mean: 128.74279999834926 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 183.1940759139932,
            "unit": "iter/sec",
            "range": "stddev: 0.00022465662031197984",
            "extra": "mean: 5.458691799998405 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.39311236501296,
            "unit": "iter/sec",
            "range": "stddev: 0.0647222156759197",
            "extra": "mean: 87.7723283999984 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.642762518966256,
            "unit": "iter/sec",
            "range": "stddev: 0.06820279536083228",
            "extra": "mean: 85.89026859999791 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 51.43572355123449,
            "unit": "iter/sec",
            "range": "stddev: 0.0012279857077558984",
            "extra": "mean: 19.44174070000031 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.551955859368015,
            "unit": "iter/sec",
            "range": "stddev: 0.001617496199757029",
            "extra": "mean: 30.72012029999769 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "b7d0f92ecaa48cd4cd9fe350683a63dd8bccfa5c",
          "message": "small formatting fix to \"Projects using XGI\" page",
          "timestamp": "2026-04-29T18:06:10-04:00",
          "tree_id": "f0db6ffd400aa69dd129e851074a45eda16a006a",
          "url": "https://github.com/xgi-org/xgi/commit/b7d0f92ecaa48cd4cd9fe350683a63dd8bccfa5c"
        },
        "date": 1777500432424,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 87.88624665136973,
            "unit": "iter/sec",
            "range": "stddev: 0.0023711280300693083",
            "extra": "mean: 11.378344600001356 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 64.39537897212756,
            "unit": "iter/sec",
            "range": "stddev: 0.000357171750233152",
            "extra": "mean: 15.529064600005427 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 26.673161972808554,
            "unit": "iter/sec",
            "range": "stddev: 0.048715374899470774",
            "extra": "mean: 37.490868200006844 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 28.060992621531774,
            "unit": "iter/sec",
            "range": "stddev: 0.039613138686774046",
            "extra": "mean: 35.636658099994634 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 16.38655452132565,
            "unit": "iter/sec",
            "range": "stddev: 0.03629621139608163",
            "extra": "mean: 61.02564140000197 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1235.3715027670466,
            "unit": "iter/sec",
            "range": "stddev: 0.000044578833347391615",
            "extra": "mean: 809.4731000028332 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 134.4606225074981,
            "unit": "iter/sec",
            "range": "stddev: 0.0006572518963572526",
            "extra": "mean: 7.437121600000296 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 14641.609992099353,
            "unit": "iter/sec",
            "range": "stddev: 0.000006630643454601054",
            "extra": "mean: 68.29849999689941 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 255.01461373989522,
            "unit": "iter/sec",
            "range": "stddev: 0.0002238797765144558",
            "extra": "mean: 3.9213439000008066 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9747.59575596605,
            "unit": "iter/sec",
            "range": "stddev: 0.0000217497293135164",
            "extra": "mean: 102.5893999951677 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9380.44065546899,
            "unit": "iter/sec",
            "range": "stddev: 0.000009638769235081052",
            "extra": "mean: 106.60480000126427 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 238.07965521459616,
            "unit": "iter/sec",
            "range": "stddev: 0.0002609938589176776",
            "extra": "mean: 4.200274900006207 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7900.335684821339,
            "unit": "iter/sec",
            "range": "stddev: 0.000011293234154966994",
            "extra": "mean: 126.57690000708044 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 183.71482696978043,
            "unit": "iter/sec",
            "range": "stddev: 0.0002765221865609854",
            "extra": "mean: 5.44321879999643 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.160651594241727,
            "unit": "iter/sec",
            "range": "stddev: 0.06220656784343206",
            "extra": "mean: 89.60050329999945 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.410622714651655,
            "unit": "iter/sec",
            "range": "stddev: 0.06991569109028985",
            "extra": "mean: 87.63763600000232 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 50.570963626310146,
            "unit": "iter/sec",
            "range": "stddev: 0.001337940113992258",
            "extra": "mean: 19.774193100005277 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.50385203962902,
            "unit": "iter/sec",
            "range": "stddev: 0.001606984120751371",
            "extra": "mean: 30.765584300002047 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03ebe7fdf7d12903324d6fa23f0e300988a828b6",
          "message": "Merge pull request #716 from xgi-org/dev\n\nv0.10.2",
          "timestamp": "2026-05-15T14:11:24-04:00",
          "tree_id": "7d72fde1f41a173991ce920f073d22732dd96f07",
          "url": "https://github.com/xgi-org/xgi/commit/03ebe7fdf7d12903324d6fa23f0e300988a828b6"
        },
        "date": 1778868746419,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 87.31470869268877,
            "unit": "iter/sec",
            "range": "stddev: 0.0005664257458270484",
            "extra": "mean: 11.452824099998793 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 68.02481659591099,
            "unit": "iter/sec",
            "range": "stddev: 0.00022204965741472955",
            "extra": "mean: 14.700517400000024 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 27.80023751244029,
            "unit": "iter/sec",
            "range": "stddev: 0.046730216397673933",
            "extra": "mean: 35.97091570000117 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 42.22425395010692,
            "unit": "iter/sec",
            "range": "stddev: 0.0020532574707368936",
            "extra": "mean: 23.683070900000303 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 22.251708158494882,
            "unit": "iter/sec",
            "range": "stddev: 0.0012800198899265286",
            "extra": "mean: 44.94037010000227 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 996.6980390670855,
            "unit": "iter/sec",
            "range": "stddev: 0.00003355733048891546",
            "extra": "mean: 1.0033128999992869 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 45.69201265968239,
            "unit": "iter/sec",
            "range": "stddev: 0.04509957771826192",
            "extra": "mean: 21.885663200001204 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 12212.398026569394,
            "unit": "iter/sec",
            "range": "stddev: 0.0000033525893499162547",
            "extra": "mean: 81.88399999937701 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 266.8017252574166,
            "unit": "iter/sec",
            "range": "stddev: 0.00011704083873511836",
            "extra": "mean: 3.74810169999904 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10682.824795477101,
            "unit": "iter/sec",
            "range": "stddev: 0.000006081870340732803",
            "extra": "mean: 93.60819999812975 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8963.786303060711,
            "unit": "iter/sec",
            "range": "stddev: 0.000004091428086095426",
            "extra": "mean: 111.56000000340782 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 232.80321635319967,
            "unit": "iter/sec",
            "range": "stddev: 0.00017313061719415837",
            "extra": "mean: 4.295473300003039 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7701.869860037135,
            "unit": "iter/sec",
            "range": "stddev: 0.000014982180883742963",
            "extra": "mean: 129.83859999877723 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 180.67298446368866,
            "unit": "iter/sec",
            "range": "stddev: 0.00022863064206404428",
            "extra": "mean: 5.534861799999646 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.236257134746232,
            "unit": "iter/sec",
            "range": "stddev: 0.06714428277056728",
            "extra": "mean: 88.99760730000281 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.218036322902133,
            "unit": "iter/sec",
            "range": "stddev: 0.07681744527067424",
            "extra": "mean: 89.1421610000009 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 11.681734070996185,
            "unit": "iter/sec",
            "range": "stddev: 0.0014298605556963542",
            "extra": "mean: 85.60372920000248 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 36.500261887553364,
            "unit": "iter/sec",
            "range": "stddev: 0.0011654017023741757",
            "extra": "mean: 27.3970637000005 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "a61d6700096c3b5e864f34ef58c415f7b5c072ff",
          "message": "Up-version and update changelog",
          "timestamp": "2026-05-15T14:24:52-04:00",
          "tree_id": "cc1a9e330d4e940c19d8996246a6f88168fd6b4b",
          "url": "https://github.com/xgi-org/xgi/commit/a61d6700096c3b5e864f34ef58c415f7b5c072ff"
        },
        "date": 1778869552839,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 81.2314472959121,
            "unit": "iter/sec",
            "range": "stddev: 0.0006352248755845789",
            "extra": "mean: 12.310503299998743 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 67.24583260765142,
            "unit": "iter/sec",
            "range": "stddev: 0.0002576530713927346",
            "extra": "mean: 14.870809999997192 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 26.77449498342416,
            "unit": "iter/sec",
            "range": "stddev: 0.051075166188179796",
            "extra": "mean: 37.34897710000098 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 42.42865850187684,
            "unit": "iter/sec",
            "range": "stddev: 0.0005153334631004663",
            "extra": "mean: 23.568975199999898 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 21.178516457840963,
            "unit": "iter/sec",
            "range": "stddev: 0.00133629593937905",
            "extra": "mean: 47.217660500000136 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 890.3606352342551,
            "unit": "iter/sec",
            "range": "stddev: 0.00004307159745346622",
            "extra": "mean: 1.12314039999859 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 41.88882597513547,
            "unit": "iter/sec",
            "range": "stddev: 0.04848114714134743",
            "extra": "mean: 23.87271489999705 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 11239.84480002807,
            "unit": "iter/sec",
            "range": "stddev: 0.000005814794746413098",
            "extra": "mean: 88.96920000154296 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 239.48261218527324,
            "unit": "iter/sec",
            "range": "stddev: 0.00033083621950915834",
            "extra": "mean: 4.175668500000995 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 8268.802222694907,
            "unit": "iter/sec",
            "range": "stddev: 0.000006779105615446892",
            "extra": "mean: 120.93649999940226 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8068.843371408668,
            "unit": "iter/sec",
            "range": "stddev: 0.00000767528416139897",
            "extra": "mean: 123.93350000365898 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 212.3858725929688,
            "unit": "iter/sec",
            "range": "stddev: 0.0003805213017135643",
            "extra": "mean: 4.708411100000376 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7393.9504175922,
            "unit": "iter/sec",
            "range": "stddev: 0.000010084645657327262",
            "extra": "mean: 135.24570000100766 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 161.6688022846005,
            "unit": "iter/sec",
            "range": "stddev: 0.0005500270248412837",
            "extra": "mean: 6.185485299999982 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 10.145116013373368,
            "unit": "iter/sec",
            "range": "stddev: 0.0838447074244712",
            "extra": "mean: 98.56959730000057 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 10.383026720027711,
            "unit": "iter/sec",
            "range": "stddev: 0.08595981451863913",
            "extra": "mean: 96.3110302000004 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 11.399944500282308,
            "unit": "iter/sec",
            "range": "stddev: 0.004196287646059247",
            "extra": "mean: 87.71972529999914 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 35.551443217418615,
            "unit": "iter/sec",
            "range": "stddev: 0.0011639407889912975",
            "extra": "mean: 28.128253299996686 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "de7e67b042dfea6d6b1d5cd8691efb6162d49441",
          "message": "Fix: broken link",
          "timestamp": "2026-05-15T14:46:21-04:00",
          "tree_id": "26762148581c189bbaeb5138d766c30ce21df7a1",
          "url": "https://github.com/xgi-org/xgi/commit/de7e67b042dfea6d6b1d5cd8691efb6162d49441"
        },
        "date": 1778870842339,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 84.64689800437573,
            "unit": "iter/sec",
            "range": "stddev: 0.0016532162945582037",
            "extra": "mean: 11.813782000000828 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 64.36656770607242,
            "unit": "iter/sec",
            "range": "stddev: 0.00021133466868318628",
            "extra": "mean: 15.536015600000042 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 27.628275881562782,
            "unit": "iter/sec",
            "range": "stddev: 0.047685047333685594",
            "extra": "mean: 36.19480290000041 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 42.31274025015285,
            "unit": "iter/sec",
            "range": "stddev: 0.00036437680828923814",
            "extra": "mean: 23.633543799999757 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 19.8602971092498,
            "unit": "iter/sec",
            "range": "stddev: 0.0025042474347174363",
            "extra": "mean: 50.35171400000138 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1016.7771276393213,
            "unit": "iter/sec",
            "range": "stddev: 0.0000987058652596538",
            "extra": "mean: 983.4996999998681 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 43.22080206831673,
            "unit": "iter/sec",
            "range": "stddev: 0.04717861763064671",
            "extra": "mean: 23.137006999994014 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 12824.16277461985,
            "unit": "iter/sec",
            "range": "stddev: 0.000006669356722092332",
            "extra": "mean: 77.97779999947352 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 241.98076940125148,
            "unit": "iter/sec",
            "range": "stddev: 0.00023840700037724668",
            "extra": "mean: 4.132559799997182 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9027.283157892698,
            "unit": "iter/sec",
            "range": "stddev: 0.000010243897596950571",
            "extra": "mean: 110.7752999999434 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8150.304658510518,
            "unit": "iter/sec",
            "range": "stddev: 0.000008928151671046333",
            "extra": "mean: 122.69479999815758 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 225.1807875210764,
            "unit": "iter/sec",
            "range": "stddev: 0.0002839087892020491",
            "extra": "mean: 4.440876200001753 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7115.837292022887,
            "unit": "iter/sec",
            "range": "stddev: 0.00001354029258142616",
            "extra": "mean: 140.53160000173648 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 171.4325339691145,
            "unit": "iter/sec",
            "range": "stddev: 0.0002599163291359432",
            "extra": "mean: 5.833198500000947 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 10.125173531045913,
            "unit": "iter/sec",
            "range": "stddev: 0.07893642453469353",
            "extra": "mean: 98.76373940000036 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.009216809523323,
            "unit": "iter/sec",
            "range": "stddev: 0.0749783635430725",
            "extra": "mean: 90.83298270000171 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 10.413177221826642,
            "unit": "iter/sec",
            "range": "stddev: 0.001515691849606058",
            "extra": "mean: 96.03216950000046 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 36.58671648352532,
            "unit": "iter/sec",
            "range": "stddev: 0.001068043183331882",
            "extra": "mean: 27.332324300003563 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "b53729674b363bdc5718f572e282d63c870d9158",
          "message": "Added links to \"Using XGI\" page",
          "timestamp": "2026-05-16T13:29:47-04:00",
          "tree_id": "f41e1bf239e46a1918b8ad5bd292da6008d6c5ab",
          "url": "https://github.com/xgi-org/xgi/commit/b53729674b363bdc5718f572e282d63c870d9158"
        },
        "date": 1778952643207,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 97.3564074769107,
            "unit": "iter/sec",
            "range": "stddev: 0.00022793938012597898",
            "extra": "mean: 10.271537599999903 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 65.98617543434518,
            "unit": "iter/sec",
            "range": "stddev: 0.00014596275895648392",
            "extra": "mean: 15.154689499999563 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 29.446555464732796,
            "unit": "iter/sec",
            "range": "stddev: 0.03887171803955445",
            "extra": "mean: 33.95982940000124 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 42.72223939110175,
            "unit": "iter/sec",
            "range": "stddev: 0.0004190595509748182",
            "extra": "mean: 23.407012700000962 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 21.751660857310597,
            "unit": "iter/sec",
            "range": "stddev: 0.0008636834566272926",
            "extra": "mean: 45.97350089999708 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1231.7126089343626,
            "unit": "iter/sec",
            "range": "stddev: 0.00008169068927648402",
            "extra": "mean: 811.877699997865 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 51.18394609389185,
            "unit": "iter/sec",
            "range": "stddev: 0.03834464927456979",
            "extra": "mean: 19.53737599999812 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 15862.189298982623,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018499803022205328",
            "extra": "mean: 63.04300000152807 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 256.67463786861856,
            "unit": "iter/sec",
            "range": "stddev: 0.00007513732956511571",
            "extra": "mean: 3.8959829000006607 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 11624.392625538554,
            "unit": "iter/sec",
            "range": "stddev: 0.000005525106414795289",
            "extra": "mean: 86.02599999960603 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9875.80191503821,
            "unit": "iter/sec",
            "range": "stddev: 0.0000048803060298749734",
            "extra": "mean: 101.25760000079254 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 271.25788356796494,
            "unit": "iter/sec",
            "range": "stddev: 0.00019782617377673246",
            "extra": "mean: 3.6865287999987117 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8686.995394170184,
            "unit": "iter/sec",
            "range": "stddev: 0.000008521450869938249",
            "extra": "mean: 115.11459999979934 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 192.82606439179597,
            "unit": "iter/sec",
            "range": "stddev: 0.00030415759642743895",
            "extra": "mean: 5.18602089999689 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.73154036228908,
            "unit": "iter/sec",
            "range": "stddev: 0.05844612298533971",
            "extra": "mean: 85.24029829999904 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.892609059931123,
            "unit": "iter/sec",
            "range": "stddev: 0.0639974378752692",
            "extra": "mean: 84.08583810000323 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 9.711838920247734,
            "unit": "iter/sec",
            "range": "stddev: 0.0016370292574511328",
            "extra": "mean: 102.96711139999957 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.88848619057061,
            "unit": "iter/sec",
            "range": "stddev: 0.0011903071557382303",
            "extra": "mean: 30.405777699999703 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "56703624+kaiser-dan@users.noreply.github.com",
            "name": "Daniel Kaiser",
            "username": "kaiser-dan"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b7a899d0d8023304b44410244e12da5a4bf0a83a",
          "message": "Merge pull request #722 from xgi-org/docs/add_issue_templates\n\nUpdate issue templates",
          "timestamp": "2026-05-27T16:10:10-04:00",
          "tree_id": "1c9729507628414e321496047c2b7425cb470b5b",
          "url": "https://github.com/xgi-org/xgi/commit/b7a899d0d8023304b44410244e12da5a4bf0a83a"
        },
        "date": 1779912670594,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 92.41124920655902,
            "unit": "iter/sec",
            "range": "stddev: 0.001151251322352277",
            "extra": "mean: 10.821193400002471 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 64.99855459463818,
            "unit": "iter/sec",
            "range": "stddev: 0.00032247657385929334",
            "extra": "mean: 15.38495750000095 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.380079453497,
            "unit": "iter/sec",
            "range": "stddev: 0.04481928236595643",
            "extra": "mean: 35.23598309999727 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 42.82749925290376,
            "unit": "iter/sec",
            "range": "stddev: 0.00036422784364691704",
            "extra": "mean: 23.349483799995596 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 21.576246146179596,
            "unit": "iter/sec",
            "range": "stddev: 0.0012646037090194644",
            "extra": "mean: 46.34726510000746 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1096.536436155561,
            "unit": "iter/sec",
            "range": "stddev: 0.000042509253433619125",
            "extra": "mean: 911.9623999964688 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 46.154195647607565,
            "unit": "iter/sec",
            "range": "stddev: 0.044866159782595345",
            "extra": "mean: 21.666502600004378 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 14007.210911572418,
            "unit": "iter/sec",
            "range": "stddev: 0.000003300272611894848",
            "extra": "mean: 71.39180000308443 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 246.07987984204036,
            "unit": "iter/sec",
            "range": "stddev: 0.00022356394813489414",
            "extra": "mean: 4.0637211000017714 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9038.093757221664,
            "unit": "iter/sec",
            "range": "stddev: 0.00001171030068679077",
            "extra": "mean: 110.64280000425697 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8626.802786575054,
            "unit": "iter/sec",
            "range": "stddev: 0.000008823689446854547",
            "extra": "mean: 115.91779999378105 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 241.1518783455495,
            "unit": "iter/sec",
            "range": "stddev: 0.0002121095570125014",
            "extra": "mean: 4.146764299994743 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7710.71256972418,
            "unit": "iter/sec",
            "range": "stddev: 0.000007235637132425782",
            "extra": "mean: 129.6897000059971 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 176.2616891025519,
            "unit": "iter/sec",
            "range": "stddev: 0.00031790594584999175",
            "extra": "mean: 5.67338259999417 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.121592359254338,
            "unit": "iter/sec",
            "range": "stddev: 0.06552107392052783",
            "extra": "mean: 89.91518189999965 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.478296945752613,
            "unit": "iter/sec",
            "range": "stddev: 0.06760207683657303",
            "extra": "mean: 87.12093830000072 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 10.59336253018795,
            "unit": "iter/sec",
            "range": "stddev: 0.001755410423947084",
            "extra": "mean: 94.39873289999241 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 36.240946001474946,
            "unit": "iter/sec",
            "range": "stddev: 0.0013875382899077161",
            "extra": "mean: 27.59309869999811 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dleonardotn@gmail.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "23afad98f685aa51da2001aa40137d1ca066e999",
          "message": "Merge pull request #725 from xgi-org/remove-empty-edges\n\nfeat: add empties option to cleanup methods (#570)",
          "timestamp": "2026-05-28T08:51:07+02:00",
          "tree_id": "7d012bd8ae1b5bdecfc8714e2f7dfe8de3df0f84",
          "url": "https://github.com/xgi-org/xgi/commit/23afad98f685aa51da2001aa40137d1ca066e999"
        },
        "date": 1779951120079,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 95.66398034559806,
            "unit": "iter/sec",
            "range": "stddev: 0.0001546303970641242",
            "extra": "mean: 10.453255199996647 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 64.74877975259832,
            "unit": "iter/sec",
            "range": "stddev: 0.00026075900333227874",
            "extra": "mean: 15.444306499998106 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.412226585736295,
            "unit": "iter/sec",
            "range": "stddev: 0.04489141353052375",
            "extra": "mean: 35.19611519999728 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 42.47523461270702,
            "unit": "iter/sec",
            "range": "stddev: 0.00031730938360347027",
            "extra": "mean: 23.54313069999705 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 21.734078584455908,
            "unit": "iter/sec",
            "range": "stddev: 0.0007852536431965416",
            "extra": "mean: 46.010692199999426 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1096.7532703241538,
            "unit": "iter/sec",
            "range": "stddev: 0.00004725873642718252",
            "extra": "mean: 911.7821000018012 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 46.42807012148003,
            "unit": "iter/sec",
            "range": "stddev: 0.04458971871817289",
            "extra": "mean: 21.538694100001976 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 14529.7096245201,
            "unit": "iter/sec",
            "range": "stddev: 0.000004194931574888711",
            "extra": "mean: 68.8244999963672 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 242.87041746014992,
            "unit": "iter/sec",
            "range": "stddev: 0.0004187222968178561",
            "extra": "mean: 4.117422000001625 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9395.582197327769,
            "unit": "iter/sec",
            "range": "stddev: 0.000014662444174459013",
            "extra": "mean: 106.4329999991287 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8514.014919956491,
            "unit": "iter/sec",
            "range": "stddev: 0.000006700876612996936",
            "extra": "mean: 117.4534000000449 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 242.3942501757644,
            "unit": "iter/sec",
            "range": "stddev: 0.00024167762179343178",
            "extra": "mean: 4.125510399998689 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7793.946753221277,
            "unit": "iter/sec",
            "range": "stddev: 0.000007223726094025541",
            "extra": "mean: 128.30470000153582 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 180.07152729194019,
            "unit": "iter/sec",
            "range": "stddev: 0.0002734737132306407",
            "extra": "mean: 5.553348799995206 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.562331736638738,
            "unit": "iter/sec",
            "range": "stddev: 0.06220374113757271",
            "extra": "mean: 86.48774509999555 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.505479325177072,
            "unit": "iter/sec",
            "range": "stddev: 0.06881091358169261",
            "extra": "mean: 86.91510990000495 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 10.229545194001734,
            "unit": "iter/sec",
            "range": "stddev: 0.004689800360163537",
            "extra": "mean: 97.7560566999955 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 36.07687961399834,
            "unit": "iter/sec",
            "range": "stddev: 0.0008868958274910563",
            "extra": "mean: 27.718583499998317 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dleonardotn@gmail.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2ccb1fb2fd521caa805d804abad17a4bb9027f1",
          "message": "Merge pull request #726 from xgi-org/stats-docstring-deduplication\n\ndocs: deduplicate stats docstrings and link to algorithms (#621)",
          "timestamp": "2026-05-28T08:51:10+02:00",
          "tree_id": "06d3567480323a156c679b67b515621407d1b12a",
          "url": "https://github.com/xgi-org/xgi/commit/e2ccb1fb2fd521caa805d804abad17a4bb9027f1"
        },
        "date": 1779951160208,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 96.54316202451258,
            "unit": "iter/sec",
            "range": "stddev: 0.0003485216159154672",
            "extra": "mean: 10.358061399999485 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 64.39024319885822,
            "unit": "iter/sec",
            "range": "stddev: 0.00040539184706870116",
            "extra": "mean: 15.530303199999906 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 28.94240504231355,
            "unit": "iter/sec",
            "range": "stddev: 0.04070905623955117",
            "extra": "mean: 34.55137879999981 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 42.18374659568963,
            "unit": "iter/sec",
            "range": "stddev: 0.0002794098677709046",
            "extra": "mean: 23.705812799998682 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 21.38190645627998,
            "unit": "iter/sec",
            "range": "stddev: 0.00350833541462898",
            "extra": "mean: 46.76851440000078 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1220.875853896726,
            "unit": "iter/sec",
            "range": "stddev: 0.00004598195958391876",
            "extra": "mean: 819.0840999994009 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 49.862929300500234,
            "unit": "iter/sec",
            "range": "stddev: 0.03985455091088457",
            "extra": "mean: 20.054978999999662 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 14537.334783312788,
            "unit": "iter/sec",
            "range": "stddev: 0.000005971808271464096",
            "extra": "mean: 68.78839999941988 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 253.2316857970526,
            "unit": "iter/sec",
            "range": "stddev: 0.00018905325543173472",
            "extra": "mean: 3.9489528999993695 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10719.825567060108,
            "unit": "iter/sec",
            "range": "stddev: 0.00000863846492864764",
            "extra": "mean: 93.28509999946277 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9688.824038682564,
            "unit": "iter/sec",
            "range": "stddev: 0.000011985453082067766",
            "extra": "mean: 103.21169999656377 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 245.7187802617434,
            "unit": "iter/sec",
            "range": "stddev: 0.00024018469153262942",
            "extra": "mean: 4.069693000000996 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8355.098364662073,
            "unit": "iter/sec",
            "range": "stddev: 0.00000530890041355001",
            "extra": "mean: 119.68739999872469 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 194.06785415623673,
            "unit": "iter/sec",
            "range": "stddev: 0.00035279180389725684",
            "extra": "mean: 5.152836899999613 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.814098362077672,
            "unit": "iter/sec",
            "range": "stddev: 0.0587139309010004",
            "extra": "mean: 84.64463130000013 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.781204419625283,
            "unit": "iter/sec",
            "range": "stddev: 0.06583565126173596",
            "extra": "mean: 84.880964999995 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 9.740447645511956,
            "unit": "iter/sec",
            "range": "stddev: 0.002125784338016239",
            "extra": "mean: 102.66468610000317 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.795759455831494,
            "unit": "iter/sec",
            "range": "stddev: 0.0011428103654894236",
            "extra": "mean: 30.491746999997815 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dleonardotn@gmail.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd8a39e774b9cc2545dd10b68f15816471089db9",
          "message": "Merge pull request #727 from xgi-org/docs-edges-getitem\n\ndocs: clarify that H.edges[idx] returns attributes, not members",
          "timestamp": "2026-05-28T09:03:45+02:00",
          "tree_id": "c101be2a192f681eb95cb6095ba0580149632e36",
          "url": "https://github.com/xgi-org/xgi/commit/bd8a39e774b9cc2545dd10b68f15816471089db9"
        },
        "date": 1779951886267,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 97.04524969609297,
            "unit": "iter/sec",
            "range": "stddev: 0.00015864612128091332",
            "extra": "mean: 10.304471400007742 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 65.18514350532101,
            "unit": "iter/sec",
            "range": "stddev: 0.0003223883242355449",
            "extra": "mean: 15.340918900000133 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 29.998900720281004,
            "unit": "iter/sec",
            "range": "stddev: 0.03802521860011214",
            "extra": "mean: 33.334554800001115 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 43.26381811200736,
            "unit": "iter/sec",
            "range": "stddev: 0.00046221335973585493",
            "extra": "mean: 23.11400249998883 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 21.620300983513246,
            "unit": "iter/sec",
            "range": "stddev: 0.0022307627840293257",
            "extra": "mean: 46.25282510000943 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1243.1554966142726,
            "unit": "iter/sec",
            "range": "stddev: 0.000029680537814398858",
            "extra": "mean: 804.4046000065919 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 51.76135157622629,
            "unit": "iter/sec",
            "range": "stddev: 0.03782684538891432",
            "extra": "mean: 19.319433700013633 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 14337.08200178043,
            "unit": "iter/sec",
            "range": "stddev: 0.000004661285186473135",
            "extra": "mean: 69.74920000288876 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 250.13921497971276,
            "unit": "iter/sec",
            "range": "stddev: 0.00036621949415693037",
            "extra": "mean: 3.9977738000061436 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10272.129249075091,
            "unit": "iter/sec",
            "range": "stddev: 0.000009602973308640655",
            "extra": "mean: 97.35079999018126 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9420.347196871664,
            "unit": "iter/sec",
            "range": "stddev: 0.00001050768562015722",
            "extra": "mean: 106.15319999374151 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 253.33543331505777,
            "unit": "iter/sec",
            "range": "stddev: 0.0002951330645961399",
            "extra": "mean: 3.947335700001986 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8568.04052409181,
            "unit": "iter/sec",
            "range": "stddev: 0.000009611307213952069",
            "extra": "mean: 116.712799990637 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 188.88890840826957,
            "unit": "iter/sec",
            "range": "stddev: 0.0001886066339766875",
            "extra": "mean: 5.294117099975892 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 11.963497622084283,
            "unit": "iter/sec",
            "range": "stddev: 0.055851245934934374",
            "extra": "mean: 83.58759550000059 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 11.718593012050608,
            "unit": "iter/sec",
            "range": "stddev: 0.06764913487923221",
            "extra": "mean: 85.3344765000088 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 9.999713148227988,
            "unit": "iter/sec",
            "range": "stddev: 0.002532456004264424",
            "extra": "mean: 100.00286860000642 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 33.51594855407071,
            "unit": "iter/sec",
            "range": "stddev: 0.0009936621797665649",
            "extra": "mean: 29.83654179999462 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dleonardotn@gmail.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b22f1f21a8de6a3d05d31f5abdbe9ca7ee9b1812",
          "message": "Merge pull request #724 from xgi-org/fix-layout-rng\n\nfix: accept np.random.Generator as seed in spring layouts (#712)",
          "timestamp": "2026-05-29T10:36:58+02:00",
          "tree_id": "7c6921569a3ded28f55b1b4e0d398636398f43fa",
          "url": "https://github.com/xgi-org/xgi/commit/b22f1f21a8de6a3d05d31f5abdbe9ca7ee9b1812"
        },
        "date": 1780043879196,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 76.32160280983025,
            "unit": "iter/sec",
            "range": "stddev: 0.0012347683350916142",
            "extra": "mean: 13.102450200000249 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 61.39599298684558,
            "unit": "iter/sec",
            "range": "stddev: 0.0010723875097166575",
            "extra": "mean: 16.287707899996917 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 24.68550372034213,
            "unit": "iter/sec",
            "range": "stddev: 0.057905563803582395",
            "extra": "mean: 40.50960480000043 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 36.862563384391464,
            "unit": "iter/sec",
            "range": "stddev: 0.0036867115470609916",
            "extra": "mean: 27.127793300002168 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 19.77790938570133,
            "unit": "iter/sec",
            "range": "stddev: 0.0010171815708786942",
            "extra": "mean: 50.561461299997745 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 875.9802876360092,
            "unit": "iter/sec",
            "range": "stddev: 0.00009581656206788188",
            "extra": "mean: 1.1415782000057106 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 37.26281450024953,
            "unit": "iter/sec",
            "range": "stddev: 0.05815650516720063",
            "extra": "mean: 26.836405500000637 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 10408.155830714652,
            "unit": "iter/sec",
            "range": "stddev: 0.000009360240657267541",
            "extra": "mean: 96.07850000179496 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 211.9237633931613,
            "unit": "iter/sec",
            "range": "stddev: 0.0007387248087007218",
            "extra": "mean: 4.718677999997567 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 7179.477606891163,
            "unit": "iter/sec",
            "range": "stddev: 0.000009458636118215626",
            "extra": "mean: 139.2858999992086 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 6611.2599012845985,
            "unit": "iter/sec",
            "range": "stddev: 0.000008052090834068904",
            "extra": "mean: 151.25709999779247 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 193.29727398464152,
            "unit": "iter/sec",
            "range": "stddev: 0.00014188479420453197",
            "extra": "mean: 5.173378699998921 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 5943.720102998641,
            "unit": "iter/sec",
            "range": "stddev: 0.000007630043332401632",
            "extra": "mean: 168.24480000252606 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 152.86780226345746,
            "unit": "iter/sec",
            "range": "stddev: 0.00016443518822792808",
            "extra": "mean: 6.541599900000961 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 9.847104539557709,
            "unit": "iter/sec",
            "range": "stddev: 0.08061159034671792",
            "extra": "mean: 101.55269460000227 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 9.841631138796703,
            "unit": "iter/sec",
            "range": "stddev: 0.08973003107587271",
            "extra": "mean: 101.60917289999816 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 10.51809885136074,
            "unit": "iter/sec",
            "range": "stddev: 0.001998236839980021",
            "extra": "mean: 95.0742157999997 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 36.0185152024844,
            "unit": "iter/sec",
            "range": "stddev: 0.0009292236086038638",
            "extra": "mean: 27.763498699997058 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9da777c4a4f2c09603fd265cf907bfaf59943fa3",
          "message": "Drop support for Python 3.10 and update benchmark workflow (#769)\n\n* drop support for python 3.10\n\n* Update benchmark.yml\n\n* update citations\n\n* add support for Python 3.15\n\n* Update benchmark.yml\n\n* Remove support for Python 3.15",
          "timestamp": "2026-10-12T09:40:44-04:00",
          "tree_id": "eeea319cf046e2d9e6e4b01f643cceaac35a3a68",
          "url": "https://github.com/xgi-org/xgi/commit/9da777c4a4f2c09603fd265cf907bfaf59943fa3"
        },
        "date": 1791812507297,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 95.93230157248502,
            "unit": "iter/sec",
            "range": "stddev: 0.0009094807314159042",
            "extra": "mean: 10.424017599999047 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 61.86572781218589,
            "unit": "iter/sec",
            "range": "stddev: 0.00020221800502562157",
            "extra": "mean: 16.16403839999805 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 39.056814792398995,
            "unit": "iter/sec",
            "range": "stddev: 0.0010062933522346198",
            "extra": "mean: 25.60372639999855 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 18.86759406061151,
            "unit": "iter/sec",
            "range": "stddev: 0.058513448253143856",
            "extra": "mean: 53.00092830000125 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 15.420948277535722,
            "unit": "iter/sec",
            "range": "stddev: 0.04353104486490252",
            "extra": "mean: 64.84685519999687 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1170.434451224864,
            "unit": "iter/sec",
            "range": "stddev: 0.0001422912090717126",
            "extra": "mean: 854.3835999986982 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 21.863411237382866,
            "unit": "iter/sec",
            "range": "stddev: 0.08338919130216774",
            "extra": "mean: 45.73851669999982 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 15462.379258405823,
            "unit": "iter/sec",
            "range": "stddev: 0.00000586436245301973",
            "extra": "mean: 64.67309999891313 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 296.6624964820755,
            "unit": "iter/sec",
            "range": "stddev: 0.00035334891252556685",
            "extra": "mean: 3.3708338999986154 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9196.899173653786,
            "unit": "iter/sec",
            "range": "stddev: 0.000008469557641006227",
            "extra": "mean: 108.73229999788236 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8331.12558513667,
            "unit": "iter/sec",
            "range": "stddev: 0.000011118786634678946",
            "extra": "mean: 120.03179999879876 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 239.69023392922963,
            "unit": "iter/sec",
            "range": "stddev: 0.00023616854872723214",
            "extra": "mean: 4.172051500000862 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7868.557323554732,
            "unit": "iter/sec",
            "range": "stddev: 0.000007588295100545877",
            "extra": "mean: 127.08810000106041 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 181.66173143208422,
            "unit": "iter/sec",
            "range": "stddev: 0.00033469630687379303",
            "extra": "mean: 5.504736700001445 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 12.835776039274762,
            "unit": "iter/sec",
            "range": "stddev: 0.06468815330266085",
            "extra": "mean: 77.90724899999901 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 20.08615385248404,
            "unit": "iter/sec",
            "range": "stddev: 0.0016212034016059077",
            "extra": "mean: 49.785539199996265 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 11.942029181979693,
            "unit": "iter/sec",
            "range": "stddev: 0.001621742565032484",
            "extra": "mean: 83.73786269999925 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.55537702186848,
            "unit": "iter/sec",
            "range": "stddev: 0.0015307479542225053",
            "extra": "mean: 30.71689199999952 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "94279692+raashish1601@users.noreply.github.com",
            "name": "Raashish Aggarwal",
            "username": "raashish1601"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e69d69ea0fbf53715797e96cdf46305c6aefa1c",
          "message": "fix: keep non-integer weights in incidence_matrix (#770)\n\n* fix: keep non-integer weights in incidence_matrix\n\n* Update CHANGELOG.md\n\n* Update CHANGELOG.md\n\n---------\n\nCo-authored-by: Nicholas Landry <nicholas.landry.91@gmail.com>",
          "timestamp": "2026-10-13T10:39:32-04:00",
          "tree_id": "c3d49f6c8d9cbc2b8f7d7efe17bf5cbdfd6b696b",
          "url": "https://github.com/xgi-org/xgi/commit/1e69d69ea0fbf53715797e96cdf46305c6aefa1c"
        },
        "date": 1791902428370,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 110.99395698948973,
            "unit": "iter/sec",
            "range": "stddev: 0.00008811657781064938",
            "extra": "mean: 9.009499500001539 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 75.36087042648941,
            "unit": "iter/sec",
            "range": "stddev: 0.00020189684293431124",
            "extra": "mean: 13.26948580000078 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 53.48703224286068,
            "unit": "iter/sec",
            "range": "stddev: 0.0007668877104487296",
            "extra": "mean: 18.69612050000171 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 23.62763378415084,
            "unit": "iter/sec",
            "range": "stddev: 0.049061678172290124",
            "extra": "mean: 42.323324000001605 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 21.54981126707719,
            "unit": "iter/sec",
            "range": "stddev: 0.03320918076987341",
            "extra": "mean: 46.40411869999781 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1088.0332015533013,
            "unit": "iter/sec",
            "range": "stddev: 0.00012874375758435014",
            "extra": "mean: 919.0895999978466 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 27.76024355972058,
            "unit": "iter/sec",
            "range": "stddev: 0.06638558819369668",
            "extra": "mean: 36.022738699993795 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 21064.51640206255,
            "unit": "iter/sec",
            "range": "stddev: 0.00000467856703783765",
            "extra": "mean: 47.473199997227766 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 421.9064102731671,
            "unit": "iter/sec",
            "range": "stddev: 0.00009888458903957638",
            "extra": "mean: 2.370193899999151 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 12482.15052463236,
            "unit": "iter/sec",
            "range": "stddev: 0.000014749991021218788",
            "extra": "mean: 80.11440000075254 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 11673.964840506897,
            "unit": "iter/sec",
            "range": "stddev: 0.000012551440124540333",
            "extra": "mean: 85.6606999988685 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 357.364704045791,
            "unit": "iter/sec",
            "range": "stddev: 0.00009299429738397435",
            "extra": "mean: 2.7982618000010007 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 10010.721482658097,
            "unit": "iter/sec",
            "range": "stddev: 0.00000943799286746904",
            "extra": "mean: 99.89290000049778 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 251.06888813093497,
            "unit": "iter/sec",
            "range": "stddev: 0.00011841115745552277",
            "extra": "mean: 3.9829705999991916 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 18.34142139578029,
            "unit": "iter/sec",
            "range": "stddev: 0.0441692058493543",
            "extra": "mean: 54.52140149999849 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 28.199916506251185,
            "unit": "iter/sec",
            "range": "stddev: 0.0005519197463277572",
            "extra": "mean: 35.46109790000003 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 15.781082301342524,
            "unit": "iter/sec",
            "range": "stddev: 0.0011685721666757016",
            "extra": "mean: 63.367010000000334 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 48.30027935915371,
            "unit": "iter/sec",
            "range": "stddev: 0.0015202030654663699",
            "extra": "mean: 20.703814000000875 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "94279692+raashish1601@users.noreply.github.com",
            "name": "Raashish Aggarwal",
            "username": "raashish1601"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0cc36fa7ab392522d0d06f467420a09b71228254",
          "message": "fix: raise on empty input in add_weighted_edges_from and add_weighted_simplices_from (#771)",
          "timestamp": "2026-10-18T19:15:56-04:00",
          "tree_id": "d5b3461f548d3e170a686bf5e1e02f5213acfd50",
          "url": "https://github.com/xgi-org/xgi/commit/0cc36fa7ab392522d0d06f467420a09b71228254"
        },
        "date": 1792365420406,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 110.51784151405252,
            "unit": "iter/sec",
            "range": "stddev: 0.00023724211691873332",
            "extra": "mean: 9.048312800000247 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 62.82370147774007,
            "unit": "iter/sec",
            "range": "stddev: 0.00019035059237468415",
            "extra": "mean: 15.917559400003258 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 39.48029092552186,
            "unit": "iter/sec",
            "range": "stddev: 0.0008305808920147267",
            "extra": "mean: 25.329094000002783 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 19.268991275976482,
            "unit": "iter/sec",
            "range": "stddev: 0.057179722748402335",
            "extra": "mean: 51.896852599998056 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 15.817292605652671,
            "unit": "iter/sec",
            "range": "stddev: 0.040122441110185",
            "extra": "mean: 63.22194479999865 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1185.0837771301235,
            "unit": "iter/sec",
            "range": "stddev: 0.00014184072789382582",
            "extra": "mean: 843.822199998101 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 40.52993621135608,
            "unit": "iter/sec",
            "range": "stddev: 0.05846303139884141",
            "extra": "mean: 24.67312049999748 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 15826.04016597048,
            "unit": "iter/sec",
            "range": "stddev: 0.000013093995903290965",
            "extra": "mean: 63.187000002074 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 316.3898050220227,
            "unit": "iter/sec",
            "range": "stddev: 0.00004414605930325596",
            "extra": "mean: 3.160658099999125 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10530.73869986214,
            "unit": "iter/sec",
            "range": "stddev: 0.000013807450351656993",
            "extra": "mean: 94.96009999878652 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9566.805480854584,
            "unit": "iter/sec",
            "range": "stddev: 0.000010883341692918887",
            "extra": "mean: 104.52810000174395 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 279.8395422453262,
            "unit": "iter/sec",
            "range": "stddev: 0.00013794035562741282",
            "extra": "mean: 3.573476399998299 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 9040.68398199897,
            "unit": "iter/sec",
            "range": "stddev: 0.000004516617256345793",
            "extra": "mean: 110.61109999985774 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 203.2052416223605,
            "unit": "iter/sec",
            "range": "stddev: 0.00013304813701771735",
            "extra": "mean: 4.921132899998781 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 14.175255530775173,
            "unit": "iter/sec",
            "range": "stddev: 0.055781871087128204",
            "extra": "mean: 70.54546550000111 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 22.086789464947056,
            "unit": "iter/sec",
            "range": "stddev: 0.0011482832807854307",
            "extra": "mean: 45.27593299999779 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 11.857237447746193,
            "unit": "iter/sec",
            "range": "stddev: 0.0013822195793788002",
            "extra": "mean: 84.33667660000168 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.739828451481436,
            "unit": "iter/sec",
            "range": "stddev: 0.0014724298792188964",
            "extra": "mean: 30.54383750000227 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "maximelucas@users.noreply.github.com",
            "name": "Maxime Lucas",
            "username": "maximelucas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94be5b996c28340c99d7f301e1a8a93a72838b9a",
          "message": "Trimming README and docs landing page (#778)\n\n* docs: shorten README\n\n* docs: README tweaks\n\n* docs: add section comments to README example\n\n* Update README.md\n\n* Minor language tweak\n\n* Updated ReadTheDocs build specs\n\n* docs: address review comments on README\n\n- Keep the feature list (data structures, generative models, measures,\n  datasets, drawing tools) in the intro, framed as covering the whole workflow\n- Link OTHER_RESOURCES.md from the end of the README so it is no longer orphaned\n- Split License and Support into separate sections\n\n* docs: trim docs landing page\n\nShorter intro, feature cards, and a getting-started section with the\nsame quickstart example as the README.\n\n* docs: hide right sidebar on landing page\n\n* docs: match landing page intro to README, add feature cards\n\nUse the README's first two sentences, replace the General purpose card\n(now covered by the intro) with Easy to use, and add Built by researchers\nand Open source and community-driven cards.\n\n* docs: 3-column feature grid, collapsible quickstart example\n\n* docs: keep example drawing visible, collapse only the code\n\n* docs: rename Getting started to Get started\n\n* docs: rename How to cite to Cite\n\n* docs: restore repo link on (XGI)\n\n* Minor change to the language\n\n* Updated publications in \"Using XGI\"\n\n---------\n\nCo-authored-by: Nicholas Landry <nicholas.landry.91@gmail.com>",
          "timestamp": "2026-11-01T17:33:35-05:00",
          "tree_id": "bebd123a3a08ddfb7072fe44bd9f4f9b668a9ca4",
          "url": "https://github.com/xgi-org/xgi/commit/94be5b996c28340c99d7f301e1a8a93a72838b9a"
        },
        "date": 1793572481755,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 111.15813100052286,
            "unit": "iter/sec",
            "range": "stddev: 0.0002178326737248658",
            "extra": "mean: 8.996193000000119 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 61.67288299518872,
            "unit": "iter/sec",
            "range": "stddev: 0.00018881594364417615",
            "extra": "mean: 16.214581699999542 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 40.20142780677708,
            "unit": "iter/sec",
            "range": "stddev: 0.0007434074500952259",
            "extra": "mean: 24.874738399998364 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 19.014328399280327,
            "unit": "iter/sec",
            "range": "stddev: 0.05828016998957223",
            "extra": "mean: 52.59191799999883 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 15.324292016368391,
            "unit": "iter/sec",
            "range": "stddev: 0.04502292051163837",
            "extra": "mean: 65.2558694999982 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1111.9615145668467,
            "unit": "iter/sec",
            "range": "stddev: 0.00015022217833712614",
            "extra": "mean: 899.3117000002826 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 22.456884891954598,
            "unit": "iter/sec",
            "range": "stddev: 0.08029583373750177",
            "extra": "mean: 44.529773600000055 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 17082.278501844947,
            "unit": "iter/sec",
            "range": "stddev: 0.000004852976082333197",
            "extra": "mean: 58.54020000271021 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 300.63896603292704,
            "unit": "iter/sec",
            "range": "stddev: 0.00036857273815536556",
            "extra": "mean: 3.326248799999121 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10528.853797288879,
            "unit": "iter/sec",
            "range": "stddev: 0.00001257149080244803",
            "extra": "mean: 94.97710000090365 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9651.63392510885,
            "unit": "iter/sec",
            "range": "stddev: 0.000013751100373827843",
            "extra": "mean: 103.60939999998209 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 259.958361429357,
            "unit": "iter/sec",
            "range": "stddev: 0.00030894213762697827",
            "extra": "mean: 3.8467699000008793 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8306.593026142335,
            "unit": "iter/sec",
            "range": "stddev: 0.000009967553404818715",
            "extra": "mean: 120.38629999722161 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 187.5728310133786,
            "unit": "iter/sec",
            "range": "stddev: 0.00024394781357590792",
            "extra": "mean: 5.3312624999975355 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 13.9628845751215,
            "unit": "iter/sec",
            "range": "stddev: 0.056366833089626964",
            "extra": "mean: 71.61843920000308 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 14.57209723542582,
            "unit": "iter/sec",
            "range": "stddev: 0.06551236409506007",
            "extra": "mean: 68.62430189999884 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 11.662664184157817,
            "unit": "iter/sec",
            "range": "stddev: 0.0024290841177375287",
            "extra": "mean: 85.74370180000273 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.058270343210715,
            "unit": "iter/sec",
            "range": "stddev: 0.0016094683514331005",
            "extra": "mean: 31.19319880000262 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0237aa025db45bfe018071e77bb6ebb155f7c4d",
          "message": "Consistent naming across generators (#780)\n\n* Added consistent naming for generators\n\n* rename flag complex\n\n* rename flag complex\n\n* expand acronym\n\n* Update simplicial_complexes.py\n\n* fix mismatch\n\n* fix mismatch\n\n* fix yet another mismatch\n\n* finish renaming\n\n* format with isort and black\n\n* final fix?\n\n* response to review\n\n* format with black",
          "timestamp": "2026-11-02T06:55:41-05:00",
          "tree_id": "5f080d6d406e6297fac56c97f4ef397ebca79fb0",
          "url": "https://github.com/xgi-org/xgi/commit/d0237aa025db45bfe018071e77bb6ebb155f7c4d"
        },
        "date": 1793620607181,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 104.22658501040767,
            "unit": "iter/sec",
            "range": "stddev: 0.0001934029276252443",
            "extra": "mean: 9.594481100000962 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 62.42099647568452,
            "unit": "iter/sec",
            "range": "stddev: 0.00016716028188902467",
            "extra": "mean: 16.020250499998667 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 41.435773244171834,
            "unit": "iter/sec",
            "range": "stddev: 0.000668272874620976",
            "extra": "mean: 24.133735700000614 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 18.380412219673037,
            "unit": "iter/sec",
            "range": "stddev: 0.0634158913157238",
            "extra": "mean: 54.40574390000208 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 16.128273032617532,
            "unit": "iter/sec",
            "range": "stddev: 0.04488918102635198",
            "extra": "mean: 62.00291860000249 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1015.9313271080952,
            "unit": "iter/sec",
            "range": "stddev: 0.00020850426123599522",
            "extra": "mean: 984.3184999979826 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 21.199259088437085,
            "unit": "iter/sec",
            "range": "stddev: 0.08642948606666609",
            "extra": "mean: 47.171459900003754 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 16680.761911390604,
            "unit": "iter/sec",
            "range": "stddev: 0.000004693221876014615",
            "extra": "mean: 59.94929999673104 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 316.07498588252105,
            "unit": "iter/sec",
            "range": "stddev: 0.00009312175924603394",
            "extra": "mean: 3.1638061999998968 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9752.54858458102,
            "unit": "iter/sec",
            "range": "stddev: 0.000008238995030723535",
            "extra": "mean: 102.53730000187034 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8620.778835660036,
            "unit": "iter/sec",
            "range": "stddev: 0.000006726524505423294",
            "extra": "mean: 115.99879999977247 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 267.8615290895643,
            "unit": "iter/sec",
            "range": "stddev: 0.00035025033673844955",
            "extra": "mean: 3.733272200001636 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7903.557628308445,
            "unit": "iter/sec",
            "range": "stddev: 0.000007167246457128007",
            "extra": "mean: 126.52530000138994 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 185.81512944318558,
            "unit": "iter/sec",
            "range": "stddev: 0.00011279731758831206",
            "extra": "mean: 5.381693100000007 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 13.81399363633515,
            "unit": "iter/sec",
            "range": "stddev: 0.05997887162688596",
            "extra": "mean: 72.39036200000015 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 14.904781644583837,
            "unit": "iter/sec",
            "range": "stddev: 0.06869265830520913",
            "extra": "mean: 67.09256289999956 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 13.272058046333132,
            "unit": "iter/sec",
            "range": "stddev: 0.001994495459632276",
            "extra": "mean: 75.346264800001 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 34.924764025594556,
            "unit": "iter/sec",
            "range": "stddev: 0.000970638327894403",
            "extra": "mean: 28.632977999998843 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leo@leotrs.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "leo@leotrs.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "distinct": true,
          "id": "6896b53a1dedbb6aa6c6fb3d129d4e6c5cd7192e",
          "message": "docs: add v1.0.0 CHANGELOG section\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LyLLuAmW2dQ7KCewxArJHd",
          "timestamp": "2026-11-02T13:06:51+01:00",
          "tree_id": "7b0ce8ac8da81e74348d29f9a47f8a1a13f070b1",
          "url": "https://github.com/xgi-org/xgi/commit/6896b53a1dedbb6aa6c6fb3d129d4e6c5cd7192e"
        },
        "date": 1793621274843,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 108.68330008059436,
            "unit": "iter/sec",
            "range": "stddev: 0.0011180562634044116",
            "extra": "mean: 9.201045599999702 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 62.48714561306142,
            "unit": "iter/sec",
            "range": "stddev: 0.00023256078159538873",
            "extra": "mean: 16.003291399999142 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 41.00032578448885,
            "unit": "iter/sec",
            "range": "stddev: 0.0006211675631476683",
            "extra": "mean: 24.390050099999883 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 19.537391266041087,
            "unit": "iter/sec",
            "range": "stddev: 0.0561909983863934",
            "extra": "mean: 51.18390609999963 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 16.226215827836963,
            "unit": "iter/sec",
            "range": "stddev: 0.03928879505890277",
            "extra": "mean: 61.62866379999983 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1197.9515507638391,
            "unit": "iter/sec",
            "range": "stddev: 0.00016038415784480227",
            "extra": "mean: 834.7583000016812 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 22.657149775601304,
            "unit": "iter/sec",
            "range": "stddev: 0.08055193622565517",
            "extra": "mean: 44.13617819999871 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 17532.724831622363,
            "unit": "iter/sec",
            "range": "stddev: 0.0000037850439819037447",
            "extra": "mean: 57.03619999763987 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 326.9621275191421,
            "unit": "iter/sec",
            "range": "stddev: 0.00008259211035350571",
            "extra": "mean: 3.0584581999988814 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10989.21628258124,
            "unit": "iter/sec",
            "range": "stddev: 0.000014461624461989575",
            "extra": "mean: 90.99829999570375 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9992.365832534579,
            "unit": "iter/sec",
            "range": "stddev: 0.000004533572350620196",
            "extra": "mean: 100.07639999969342 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 280.0085357803738,
            "unit": "iter/sec",
            "range": "stddev: 0.0003187893130156404",
            "extra": "mean: 3.5713196999978436 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8891.83702688724,
            "unit": "iter/sec",
            "range": "stddev: 0.000010984632313047042",
            "extra": "mean: 112.46269999958258 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 199.21626726720845,
            "unit": "iter/sec",
            "range": "stddev: 0.00032708362402175537",
            "extra": "mean: 5.01967040000153 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 14.371459711261412,
            "unit": "iter/sec",
            "range": "stddev: 0.05392793156168351",
            "extra": "mean: 69.58235419999852 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 15.294320259016098,
            "unit": "iter/sec",
            "range": "stddev: 0.06346839809615773",
            "extra": "mean: 65.3837492000008 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 11.616054333099779,
            "unit": "iter/sec",
            "range": "stddev: 0.00232474095267923",
            "extra": "mean: 86.08775160000022 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.15481685137569,
            "unit": "iter/sec",
            "range": "stddev: 0.0016211795044926566",
            "extra": "mean: 31.099539599996717 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leo@leotrs.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "leo@leotrs.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "distinct": true,
          "id": "40e250de4b82179f2d05e0642bfad0516bcc43e2",
          "message": "bump: v0.10.2 -> v1.0.0\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LyLLuAmW2dQ7KCewxArJHd",
          "timestamp": "2026-11-02T13:47:28+01:00",
          "tree_id": "c57cf0ed3174717d0aa59acbc149980e842135c1",
          "url": "https://github.com/xgi-org/xgi/commit/40e250de4b82179f2d05e0642bfad0516bcc43e2"
        },
        "date": 1793623712273,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 106.44337401439745,
            "unit": "iter/sec",
            "range": "stddev: 0.0002195382906847771",
            "extra": "mean: 9.394666499999715 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 61.31474121588154,
            "unit": "iter/sec",
            "range": "stddev: 0.0001167909695848216",
            "extra": "mean: 16.30929170000286 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 40.65592529802113,
            "unit": "iter/sec",
            "range": "stddev: 0.0006209629616929596",
            "extra": "mean: 24.596660700000683 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 19.70925179793502,
            "unit": "iter/sec",
            "range": "stddev: 0.054500080101323276",
            "extra": "mean: 50.73759320000022 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 15.800796626551499,
            "unit": "iter/sec",
            "range": "stddev: 0.03818499668996575",
            "extra": "mean: 63.28794829999965 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1203.5348299380232,
            "unit": "iter/sec",
            "range": "stddev: 0.0001545801514851617",
            "extra": "mean: 830.885799999237 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 23.639827447036733,
            "unit": "iter/sec",
            "range": "stddev: 0.07671956263506578",
            "extra": "mean: 42.301493200000095 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 18929.785639232796,
            "unit": "iter/sec",
            "range": "stddev: 0.000002180863121012846",
            "extra": "mean: 52.82679999965012 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 300.6822570619016,
            "unit": "iter/sec",
            "range": "stddev: 0.00075854678015398",
            "extra": "mean: 3.325769899998221 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 11565.052262105752,
            "unit": "iter/sec",
            "range": "stddev: 0.00001053465390468931",
            "extra": "mean: 86.46740000273212 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 10636.577915401256,
            "unit": "iter/sec",
            "range": "stddev: 0.000005752663452485664",
            "extra": "mean: 94.01519999698849 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 283.5914015089106,
            "unit": "iter/sec",
            "range": "stddev: 0.000338214388311405",
            "extra": "mean: 3.526199999997459 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 9305.926758684605,
            "unit": "iter/sec",
            "range": "stddev: 0.000007311566910890309",
            "extra": "mean: 107.45839999941609 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 189.82088539216565,
            "unit": "iter/sec",
            "range": "stddev: 0.00008762732930758297",
            "extra": "mean: 5.268124200000557 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 14.541078812292495,
            "unit": "iter/sec",
            "range": "stddev: 0.053598716551933254",
            "extra": "mean: 68.77068839999936 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 15.609876785513391,
            "unit": "iter/sec",
            "range": "stddev: 0.06110226729107518",
            "extra": "mean: 64.0620047000013 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 11.571648661871944,
            "unit": "iter/sec",
            "range": "stddev: 0.001827447393727363",
            "extra": "mean: 86.41810939999885 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 33.11830358458137,
            "unit": "iter/sec",
            "range": "stddev: 0.0010494329014618684",
            "extra": "mean: 30.194783299998562 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "leo@leotrs.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "leo@leotrs.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "distinct": true,
          "id": "96ea3259cd9e175af20a2a6202abf143f63bc5ec",
          "message": "docs: credit first-time contributors in v1.0.0 CHANGELOG\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LyLLuAmW2dQ7KCewxArJHd",
          "timestamp": "2026-11-02T13:58:49+01:00",
          "tree_id": "d09433de4069c60bb3ccf03bd57a88184bd22202",
          "url": "https://github.com/xgi-org/xgi/commit/96ea3259cd9e175af20a2a6202abf143f63bc5ec"
        },
        "date": 1793624387654,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 106.41004309904076,
            "unit": "iter/sec",
            "range": "stddev: 0.0007736899460875276",
            "extra": "mean: 9.397609200000545 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 101.32710028457285,
            "unit": "iter/sec",
            "range": "stddev: 0.0004409819937643125",
            "extra": "mean: 9.869028100000321 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 64.50631658108246,
            "unit": "iter/sec",
            "range": "stddev: 0.0009009965364307042",
            "extra": "mean: 15.5023577999998 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 15.244997173905658,
            "unit": "iter/sec",
            "range": "stddev: 0.10388025188705341",
            "extra": "mean: 65.59528929999843 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 18.153575278484613,
            "unit": "iter/sec",
            "range": "stddev: 0.07134938434311162",
            "extra": "mean: 55.085567699999416 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1278.7342781224172,
            "unit": "iter/sec",
            "range": "stddev: 0.00012909521212933235",
            "extra": "mean: 782.023299999679 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 16.06358065459814,
            "unit": "iter/sec",
            "range": "stddev: 0.12192847063355604",
            "extra": "mean: 62.25262110000074 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 19081.529651720153,
            "unit": "iter/sec",
            "range": "stddev: 0.000009283207742013937",
            "extra": "mean: 52.406700000062756 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 451.3166124138119,
            "unit": "iter/sec",
            "range": "stddev: 0.0004108726863571949",
            "extra": "mean: 2.215739400000416 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9757.687350148566,
            "unit": "iter/sec",
            "range": "stddev: 0.000008907449930906449",
            "extra": "mean: 102.48329999882344 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8662.538678151874,
            "unit": "iter/sec",
            "range": "stddev: 0.000007404901622655495",
            "extra": "mean: 115.43960000111042 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 307.2390214202532,
            "unit": "iter/sec",
            "range": "stddev: 0.0003098967189980984",
            "extra": "mean: 3.254794900001201 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8231.773823758065,
            "unit": "iter/sec",
            "range": "stddev: 0.00000543827254376701",
            "extra": "mean: 121.48050000035937 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 224.95094719649632,
            "unit": "iter/sec",
            "range": "stddev: 0.0004290252415839538",
            "extra": "mean: 4.445413599999171 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 15.571454900311938,
            "unit": "iter/sec",
            "range": "stddev: 0.08718993175227989",
            "extra": "mean: 64.2200748999997 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 15.612533757712308,
            "unit": "iter/sec",
            "range": "stddev: 0.1005087488785196",
            "extra": "mean: 64.05110250000376 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 23.74785210770593,
            "unit": "iter/sec",
            "range": "stddev: 0.002535809159540618",
            "extra": "mean: 42.109071399998754 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 68.51637163415127,
            "unit": "iter/sec",
            "range": "stddev: 0.0012792379787068162",
            "extra": "mean: 14.595051899998168 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1096704+leotrs@users.noreply.github.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87540a2391691e13cf8f65064ff7c3071e100b8b",
          "message": "Merge pull request #781 from xgi-org/dev\n\nv1.0.0-rc",
          "timestamp": "2026-11-02T14:04:55+01:00",
          "tree_id": "d09433de4069c60bb3ccf03bd57a88184bd22202",
          "url": "https://github.com/xgi-org/xgi/commit/87540a2391691e13cf8f65064ff7c3071e100b8b"
        },
        "date": 1793624744681,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 196.51765604038962,
            "unit": "iter/sec",
            "range": "stddev: 0.00020690161596808603",
            "extra": "mean: 5.0886012999995955 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 115.88813462067748,
            "unit": "iter/sec",
            "range": "stddev: 0.0001470958486428751",
            "extra": "mean: 8.629011099998962 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 73.97747811901785,
            "unit": "iter/sec",
            "range": "stddev: 0.0004981478904192455",
            "extra": "mean: 13.517627599999571 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 21.21043102357453,
            "unit": "iter/sec",
            "range": "stddev: 0.07050439844668614",
            "extra": "mean: 47.14661379999967 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 24.221011048411647,
            "unit": "iter/sec",
            "range": "stddev: 0.044248622088966634",
            "extra": "mean: 41.28646810000021 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1598.7340584280282,
            "unit": "iter/sec",
            "range": "stddev: 0.00012185180703343567",
            "extra": "mean: 625.4948999981025 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 21.741577118437768,
            "unit": "iter/sec",
            "range": "stddev: 0.09014699748856109",
            "extra": "mean: 45.99482339999881 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 32131.920813712954,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027086799606040503",
            "extra": "mean: 31.121700000369398 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 641.014751992858,
            "unit": "iter/sec",
            "range": "stddev: 0.00002790279215917133",
            "extra": "mean: 1.5600265000003333 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 15199.09291839307,
            "unit": "iter/sec",
            "range": "stddev: 0.000011153048833305218",
            "extra": "mean: 65.79339999888134 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 12896.569512594919,
            "unit": "iter/sec",
            "range": "stddev: 0.000007378709192215951",
            "extra": "mean: 77.53999999948746 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 497.62362326842,
            "unit": "iter/sec",
            "range": "stddev: 0.0004704762242045052",
            "extra": "mean: 2.0095508999993683 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 12560.320941432927,
            "unit": "iter/sec",
            "range": "stddev: 0.0000042278502770567586",
            "extra": "mean: 79.61579999928858 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 357.4536119937419,
            "unit": "iter/sec",
            "range": "stddev: 0.00007315025232119439",
            "extra": "mean: 2.7975657999995462 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 21.200032953331135,
            "unit": "iter/sec",
            "range": "stddev: 0.05980149250813499",
            "extra": "mean: 47.169738000000194 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 21.28624271517022,
            "unit": "iter/sec",
            "range": "stddev: 0.07312950838682993",
            "extra": "mean: 46.978699499997845 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 24.80393315571222,
            "unit": "iter/sec",
            "range": "stddev: 0.0010711693521918103",
            "extra": "mean: 40.316186699999434 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 73.88017036795627,
            "unit": "iter/sec",
            "range": "stddev: 0.0007136590532118127",
            "extra": "mean: 13.53543170000222 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "maximelucas@users.noreply.github.com",
            "name": "Maxime Lucas",
            "username": "maximelucas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e1dba3a300b3b61b8a96a47c5c3fac891c3c4cbc",
          "message": "Fix watts strogatz (#783)\n\n* docs: fix k and l descriptions in ring_lattice docstring\n\nl is an offset of the clockwise block, not an overlap: edges originating\nat the same node always overlap in d-1 nodes. Each node originates k//2\nedges and has degree k*d/2, not k.\n\n* fix: watts_strogatz_hypergraph produced edges of wrong size (#782)\n\nReplacement nodes were drawn with replacement and could include the\nkept node, so rewired edges could collapse to a smaller size. They are\nnow drawn without replacement from the other nodes, and returned as\nplain ints instead of np.int64.\n\n* fix: watts_strogatz_hypergraph keeps the originating node when rewiring\n\nThe kept node was min(members), which is not the originating node for\nedges that wrap around the ring (e.g. [18, 1, 2] for n=20, l=2). Nodes\nnear the end of the ring could then lose all their edges at p=1.\n\nThe edge lists are factored out of ring_lattice into a private helper so\nboth functions share them.\n\n* docs: fix k and l descriptions in watts_strogatz_hypergraph docstring\n\n* feat: watts_strogatz_hypergraph follows the rewiring rule of Raghav et al.\n\nPreviously all nodes but one were replaced when rewiring an edge, which\nrandomizes the hypergraph much faster than the model cited in the\ndocstring. Following the paper, only the farthest node from the\noriginating node is replaced, by a node drawn uniformly among nodes not\nconnected to the originating node. Edges are rewired in place and keep\ntheir IDs.\n\n* perf: rejection sampling for rewiring in watts_strogatz_hypergraph\n\nBuilding the full candidate list costs O(n) per rewired edge, so the\ngenerator was quadratic in n. When at least half of the nodes are valid\ncandidates, draw uniformly and reject instead (at most 2 draws on\naverage); otherwise fall back to the explicit list, so dense lattices\nare no slower. n=5000, d=3, k=8, p=0.3: 1.5s -> 0.1s.\n\n* docs: comment edge ID reuse and neighbor re-reading in watts_strogatz_hypergraph\n\nAddresses review comments on #783.\n\n* docs: shorten edge ID reuse comment\n\n* docs: clarify edge ID reuse comment\n\n* Revert \"docs: clarify edge ID reuse comment\"\n\nThis reverts commit f4c583c398ed5e0ad32fbdc531e7be5b39da2566.",
          "timestamp": "2026-11-05T15:23:25+01:00",
          "tree_id": "5b42c24863135e4c282bb3fb1c77a597ea545b82",
          "url": "https://github.com/xgi-org/xgi/commit/e1dba3a300b3b61b8a96a47c5c3fac891c3c4cbc"
        },
        "date": 1793888671684,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 109.27975006232668,
            "unit": "iter/sec",
            "range": "stddev: 0.0002518991944223841",
            "extra": "mean: 9.150826200001916 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 62.40004955062207,
            "unit": "iter/sec",
            "range": "stddev: 0.0001754306358212044",
            "extra": "mean: 16.02562830000238 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 40.81485886159609,
            "unit": "iter/sec",
            "range": "stddev: 0.0007779502124403068",
            "extra": "mean: 24.500881000005847 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 19.8752539227669,
            "unit": "iter/sec",
            "range": "stddev: 0.053803184681965925",
            "extra": "mean: 50.31382259999759 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 16.737775347765236,
            "unit": "iter/sec",
            "range": "stddev: 0.03870810221160475",
            "extra": "mean: 59.7450963 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1216.2484961165758,
            "unit": "iter/sec",
            "range": "stddev: 0.00015549850132851942",
            "extra": "mean: 822.2003999946992 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 40.3341952670239,
            "unit": "iter/sec",
            "range": "stddev: 0.0590182816137071",
            "extra": "mean: 24.792858599997203 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 18376.171250655458,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028429527388773788",
            "extra": "mean: 54.41830000165737 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 318.6554575146916,
            "unit": "iter/sec",
            "range": "stddev: 0.00021453960605923614",
            "extra": "mean: 3.1381857000013724 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 11215.301259784073,
            "unit": "iter/sec",
            "range": "stddev: 0.000008272477353129484",
            "extra": "mean: 89.16390000024421 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 10297.844558127415,
            "unit": "iter/sec",
            "range": "stddev: 0.000004277364975808156",
            "extra": "mean: 97.10770000026514 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 277.81909565101233,
            "unit": "iter/sec",
            "range": "stddev: 0.0002793022814969437",
            "extra": "mean: 3.5994646000006014 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8915.127098949946,
            "unit": "iter/sec",
            "range": "stddev: 0.000014367376726779363",
            "extra": "mean: 112.16889999445812 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 201.7449241281798,
            "unit": "iter/sec",
            "range": "stddev: 0.0003776105022425556",
            "extra": "mean: 4.956754199994862 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 14.122030809658206,
            "unit": "iter/sec",
            "range": "stddev: 0.058723251703801486",
            "extra": "mean: 70.81134530000384 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 15.598855830164599,
            "unit": "iter/sec",
            "range": "stddev: 0.06028722413163082",
            "extra": "mean: 64.10726599999919 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 12.767110306003337,
            "unit": "iter/sec",
            "range": "stddev: 0.0010453318958975248",
            "extra": "mean: 78.3262599000011 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 31.09652726826185,
            "unit": "iter/sec",
            "range": "stddev: 0.0008188280893369375",
            "extra": "mean: 32.15793170000154 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1096704+leotrs@users.noreply.github.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3acfd3c15850b84af2887d9126c93c09fac8a65b",
          "message": "docs: add API pages for AHORN and hypergraphx-data loaders (#784)\n\n* docs: add API pages for AHORN and hypergraphx-data loaders\n\nBoth loaders shipped in v1.0.0 (#759) exported in xgi.readwrite but\nhad no pages under docs/source/api/readwrite/, so load_ahorn_data and\nload_hypergraphx_data were invisible on readthedocs. Mirror the layout\nof xgi.readwrite.bigg_data.rst and wire into the parent toctree.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LyLLuAmW2dQ7KCewxArJHd\n\n* docs: mention AHORN and hypergraphx-data loaders on xgi-data page\n\nMatches the existing load_xgi_data and load_bigg_data blocks: tiny code\nsnippet plus a link to the API page, with a brief credit to the upstream\nsource repo. Per @maximelucas on #784.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LyLLuAmW2dQ7KCewxArJHd\n\n---------\n\nCo-authored-by: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T13:59:09+01:00",
          "tree_id": "16f2e5c37c493edfb682a38f282e4d3630079859",
          "url": "https://github.com/xgi-org/xgi/commit/3acfd3c15850b84af2887d9126c93c09fac8a65b"
        },
        "date": 1794056413183,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 112.39962165845081,
            "unit": "iter/sec",
            "range": "stddev: 0.00021608286699309581",
            "extra": "mean: 8.896827099994198 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 62.848690426559365,
            "unit": "iter/sec",
            "range": "stddev: 0.00023935780417591856",
            "extra": "mean: 15.911230499997941 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 40.14485500146621,
            "unit": "iter/sec",
            "range": "stddev: 0.0005244998501968111",
            "extra": "mean: 24.909792299996525 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 19.358650915129626,
            "unit": "iter/sec",
            "range": "stddev: 0.055964100001791056",
            "extra": "mean: 51.65649220000432 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 16.323593857793785,
            "unit": "iter/sec",
            "range": "stddev: 0.04024925473874869",
            "extra": "mean: 61.26101939999842 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1181.0786011292428,
            "unit": "iter/sec",
            "range": "stddev: 0.00017911585350656903",
            "extra": "mean: 846.6837000042915 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 22.06032828711291,
            "unit": "iter/sec",
            "range": "stddev: 0.08222982301128233",
            "extra": "mean: 45.33024110000099 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 14304.985143867338,
            "unit": "iter/sec",
            "range": "stddev: 0.00001151547909768984",
            "extra": "mean: 69.90570000198204 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 305.7880479074939,
            "unit": "iter/sec",
            "range": "stddev: 0.000297961974177439",
            "extra": "mean: 3.2702389999968773 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10221.771555372727,
            "unit": "iter/sec",
            "range": "stddev: 0.00000809885986997027",
            "extra": "mean: 97.83040000286292 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9661.004995455536,
            "unit": "iter/sec",
            "range": "stddev: 0.000007708223137222561",
            "extra": "mean: 103.5089000026801 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 272.34316982396786,
            "unit": "iter/sec",
            "range": "stddev: 0.0003135108296805197",
            "extra": "mean: 3.6718379999996387 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8860.50377256691,
            "unit": "iter/sec",
            "range": "stddev: 0.000007997367369372836",
            "extra": "mean: 112.8604000030009 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 186.88227000057628,
            "unit": "iter/sec",
            "range": "stddev: 0.0004134717918256096",
            "extra": "mean: 5.3509624000014355 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 14.168329614137841,
            "unit": "iter/sec",
            "range": "stddev: 0.05382191242846471",
            "extra": "mean: 70.57995030000939 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 14.938405622355099,
            "unit": "iter/sec",
            "range": "stddev: 0.06657158546700692",
            "extra": "mean: 66.94154819999767 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 12.248708137327355,
            "unit": "iter/sec",
            "range": "stddev: 0.0022687212689577736",
            "extra": "mean: 81.64126279999664 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 30.848342434956642,
            "unit": "iter/sec",
            "range": "stddev: 0.0012463560449259693",
            "extra": "mean: 32.41665260000559 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9b42e615a1c4d722662a2fd836f9296d3ba9f7f0",
          "message": "Add support for Python 3.15 (#773)\n\n* Added support for Python 3.15\n\n* chore: lift Python version ceiling to allow 3.15\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01LyLLuAmW2dQ7KCewxArJHd\n\n* Update installing.rst\n\n---------\n\nCo-authored-by: Leo Torres <leo@leotrs.com>\nCo-authored-by: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T13:59:13+01:00",
          "tree_id": "02ac27ca2503fac1d67f0b377ebfcfa6f0f91d29",
          "url": "https://github.com/xgi-org/xgi/commit/9b42e615a1c4d722662a2fd836f9296d3ba9f7f0"
        },
        "date": 1794056477326,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 107.2851647832925,
            "unit": "iter/sec",
            "range": "stddev: 0.0002802917835713499",
            "extra": "mean: 9.320953200005988 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 61.57457417361799,
            "unit": "iter/sec",
            "range": "stddev: 0.00020630314981375658",
            "extra": "mean: 16.24046960000669 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 39.429487801414616,
            "unit": "iter/sec",
            "range": "stddev: 0.0006398425045318399",
            "extra": "mean: 25.361729399998012 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 18.982545147306,
            "unit": "iter/sec",
            "range": "stddev: 0.057043370386613085",
            "extra": "mean: 52.67997480000304 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 15.86885332165745,
            "unit": "iter/sec",
            "range": "stddev: 0.04211517676513004",
            "extra": "mean: 63.01652550000085 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1169.4425138838756,
            "unit": "iter/sec",
            "range": "stddev: 0.00014465998276188977",
            "extra": "mean: 855.1083000043036 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 23.09567482839679,
            "unit": "iter/sec",
            "range": "stddev: 0.07795239393798986",
            "extra": "mean: 43.298150300006455 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 16863.520159613025,
            "unit": "iter/sec",
            "range": "stddev: 0.000004204054383579295",
            "extra": "mean: 59.2995999966206 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 300.21690671559537,
            "unit": "iter/sec",
            "range": "stddev: 0.00004161055964646454",
            "extra": "mean: 3.3309249999945223 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10056.497401382563,
            "unit": "iter/sec",
            "range": "stddev: 0.000016021625289641328",
            "extra": "mean: 99.43820001012682 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9673.097664849176,
            "unit": "iter/sec",
            "range": "stddev: 0.000005554235476450467",
            "extra": "mean: 103.3794999955262 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 263.7789275135871,
            "unit": "iter/sec",
            "range": "stddev: 0.0003878795081087038",
            "extra": "mean: 3.7910534000047846 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8266.286858755231,
            "unit": "iter/sec",
            "range": "stddev: 0.000009796532134991808",
            "extra": "mean: 120.97329999392059 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 190.44567926453374,
            "unit": "iter/sec",
            "range": "stddev: 0.0002765156882784367",
            "extra": "mean: 5.250841100001935 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 14.213931656620495,
            "unit": "iter/sec",
            "range": "stddev: 0.05298235938657255",
            "extra": "mean: 70.35351119999405 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 14.834047299987061,
            "unit": "iter/sec",
            "range": "stddev: 0.062229278819194794",
            "extra": "mean: 67.41248559999349 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 11.660381804440656,
            "unit": "iter/sec",
            "range": "stddev: 0.0018994256470947336",
            "extra": "mean: 85.76048509999623 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 32.10946749381863,
            "unit": "iter/sec",
            "range": "stddev: 0.001680694203900297",
            "extra": "mean: 31.143462600010707 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2cb2f0e71203fccaf57115cc4e2a53c90c1a1581",
          "message": "Automated contributor list (#786)\n\n* Automated contributor list\n\n* removed redundant text\n\n* Update contributors.js\n\n* Added XGI-DATA contributors",
          "timestamp": "2026-11-12T16:37:52-05:00",
          "tree_id": "9450515093687d1218d66285a9746eccea0356b2",
          "url": "https://github.com/xgi-org/xgi/commit/2cb2f0e71203fccaf57115cc4e2a53c90c1a1581"
        },
        "date": 1794519536555,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 114.1185495217404,
            "unit": "iter/sec",
            "range": "stddev: 0.00017299507546394367",
            "extra": "mean: 8.762817299999881 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 73.26973896108534,
            "unit": "iter/sec",
            "range": "stddev: 0.0013371255970729026",
            "extra": "mean: 13.648199300001806 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 47.72338639499293,
            "unit": "iter/sec",
            "range": "stddev: 0.0007833533145789219",
            "extra": "mean: 20.954087200000515 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 18.721162973618604,
            "unit": "iter/sec",
            "range": "stddev: 0.06805669095544646",
            "extra": "mean: 53.41548500000641 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 17.227118167291273,
            "unit": "iter/sec",
            "range": "stddev: 0.053579688608017775",
            "extra": "mean: 58.0480141999999 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1083.3929831487815,
            "unit": "iter/sec",
            "range": "stddev: 0.00015830474700682243",
            "extra": "mean: 923.0260999970596 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 19.72980524955835,
            "unit": "iter/sec",
            "range": "stddev: 0.0943371639904647",
            "extra": "mean: 50.684737500000665 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 13871.626420919754,
            "unit": "iter/sec",
            "range": "stddev: 0.00000588882852063718",
            "extra": "mean: 72.08959999758235 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 323.5218851235293,
            "unit": "iter/sec",
            "range": "stddev: 0.0005165261761577767",
            "extra": "mean: 3.090980999996873 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 8331.785010065609,
            "unit": "iter/sec",
            "range": "stddev: 0.000011328648982363723",
            "extra": "mean: 120.022299998368 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 7704.925990216046,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029026016100775803",
            "extra": "mean: 129.7871000019768 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 243.33370879745948,
            "unit": "iter/sec",
            "range": "stddev: 0.00009572133461166859",
            "extra": "mean: 4.109582699996395 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7088.950736063252,
            "unit": "iter/sec",
            "range": "stddev: 0.000004523125446629198",
            "extra": "mean: 141.06459999965182 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 190.7808766209466,
            "unit": "iter/sec",
            "range": "stddev: 0.00007122345084675535",
            "extra": "mean: 5.241615500000307 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 13.751883590338025,
            "unit": "iter/sec",
            "range": "stddev: 0.07271597218497945",
            "extra": "mean: 72.71731130000205 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 14.724330878513948,
            "unit": "iter/sec",
            "range": "stddev: 0.07758733449714268",
            "extra": "mean: 67.91480090000022 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 17.315838430663376,
            "unit": "iter/sec",
            "range": "stddev: 0.0023985512969038523",
            "extra": "mean: 57.75059659999897 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 45.25964487445049,
            "unit": "iter/sec",
            "range": "stddev: 0.0010971292445934183",
            "extra": "mean: 22.0947381000002 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "80f5ee5f887717a40100e439d1eae64768ff8831",
          "message": "Format with isort and black",
          "timestamp": "2026-11-13T09:04:45-05:00",
          "tree_id": "311d8e85eddc2f7937656f9206a989b130cdf3db",
          "url": "https://github.com/xgi-org/xgi/commit/80f5ee5f887717a40100e439d1eae64768ff8831"
        },
        "date": 1794578754978,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 95.61009682395422,
            "unit": "iter/sec",
            "range": "stddev: 0.0001936970102410998",
            "extra": "mean: 10.459146400000918 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 65.3166921293922,
            "unit": "iter/sec",
            "range": "stddev: 0.0002441612449866456",
            "extra": "mean: 15.310022100001675 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 44.459164972761286,
            "unit": "iter/sec",
            "range": "stddev: 0.0009893445534210215",
            "extra": "mean: 22.492550200001915 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 19.73647417583318,
            "unit": "iter/sec",
            "range": "stddev: 0.058935268997498104",
            "extra": "mean: 50.66761120000223 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 19.119823440208116,
            "unit": "iter/sec",
            "range": "stddev: 0.03869773785334953",
            "extra": "mean: 52.301738200000614 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 997.0926771752539,
            "unit": "iter/sec",
            "range": "stddev: 0.00012529644227669452",
            "extra": "mean: 1.0029157999966287 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 23.021725620886937,
            "unit": "iter/sec",
            "range": "stddev: 0.07978170774607223",
            "extra": "mean: 43.43723039999787 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 18669.394888240207,
            "unit": "iter/sec",
            "range": "stddev: 0.000005076476957152246",
            "extra": "mean: 53.563599998085465 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 371.4297568206096,
            "unit": "iter/sec",
            "range": "stddev: 0.00007991676433436431",
            "extra": "mean: 2.692299099996376 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10758.159795124302,
            "unit": "iter/sec",
            "range": "stddev: 0.000020225739334630315",
            "extra": "mean: 92.95270000109213 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 10229.572056205865,
            "unit": "iter/sec",
            "range": "stddev: 0.000014197175257925586",
            "extra": "mean: 97.75579999882211 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 314.352004836764,
            "unit": "iter/sec",
            "range": "stddev: 0.0003201544727578826",
            "extra": "mean: 3.1811471999972696 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 9284.766576313881,
            "unit": "iter/sec",
            "range": "stddev: 0.000007928221997612368",
            "extra": "mean: 107.70330000013928 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 212.25589749315054,
            "unit": "iter/sec",
            "range": "stddev: 0.0001147135778209455",
            "extra": "mean: 4.711294299995927 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 15.869593557380492,
            "unit": "iter/sec",
            "range": "stddev: 0.05086876262005421",
            "extra": "mean: 63.013586099999934 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 16.65305947952152,
            "unit": "iter/sec",
            "range": "stddev: 0.060998927086875376",
            "extra": "mean: 60.0490258999983 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 13.696149070200983,
            "unit": "iter/sec",
            "range": "stddev: 0.002707883772388546",
            "extra": "mean: 73.01322400000174 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 39.86257759056458,
            "unit": "iter/sec",
            "range": "stddev: 0.0017734381035320814",
            "extra": "mean: 25.086185099999625 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "be2dadffbe88a6227f84da7749fa53675058909a",
          "message": "Updated the CHANGELOG for v1.1",
          "timestamp": "2026-11-13T09:11:27-05:00",
          "tree_id": "0cba563631183bccdf18af38464c3d96829b4be2",
          "url": "https://github.com/xgi-org/xgi/commit/be2dadffbe88a6227f84da7749fa53675058909a"
        },
        "date": 1794579231767,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 133.18288284577125,
            "unit": "iter/sec",
            "range": "stddev: 0.0008259092544037355",
            "extra": "mean: 7.508472400000699 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 94.94225787517972,
            "unit": "iter/sec",
            "range": "stddev: 0.003077777435717827",
            "extra": "mean: 10.53271770000137 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 58.59608354325573,
            "unit": "iter/sec",
            "range": "stddev: 0.0009745517425828171",
            "extra": "mean: 17.065986999998017 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 13.314859445188148,
            "unit": "iter/sec",
            "range": "stddev: 0.11263050479486812",
            "extra": "mean: 75.10405979999959 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 19.880736337464253,
            "unit": "iter/sec",
            "range": "stddev: 0.06074023371282588",
            "extra": "mean: 50.299947799999245 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1169.3448757033434,
            "unit": "iter/sec",
            "range": "stddev: 0.0002237003744266303",
            "extra": "mean: 855.1796999995531 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 17.47701149059702,
            "unit": "iter/sec",
            "range": "stddev: 0.11242752187683505",
            "extra": "mean: 57.21802039999915 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 23937.188815862144,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023125067683227597",
            "extra": "mean: 41.776000001192415 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 519.15548769188,
            "unit": "iter/sec",
            "range": "stddev: 0.0000591483526743109",
            "extra": "mean: 1.9262051999987762 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 9875.879940831892,
            "unit": "iter/sec",
            "range": "stddev: 0.000013642655685781238",
            "extra": "mean: 101.25680000072634 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 7089.589009416566,
            "unit": "iter/sec",
            "range": "stddev: 0.000039327850015177655",
            "extra": "mean: 141.05190000037737 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 261.51812106123947,
            "unit": "iter/sec",
            "range": "stddev: 0.00024118056736308725",
            "extra": "mean: 3.823826800001484 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7865.289611733273,
            "unit": "iter/sec",
            "range": "stddev: 0.000014796859114128742",
            "extra": "mean: 127.1409000004553 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 224.49022199167365,
            "unit": "iter/sec",
            "range": "stddev: 0.00015568167407990313",
            "extra": "mean: 4.454536999999448 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 13.903159342667237,
            "unit": "iter/sec",
            "range": "stddev: 0.0993207233127053",
            "extra": "mean: 71.9260979000012 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 13.704208275395589,
            "unit": "iter/sec",
            "range": "stddev: 0.1114235972532415",
            "extra": "mean: 72.97028619999821 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 23.387402521101055,
            "unit": "iter/sec",
            "range": "stddev: 0.003857661302373799",
            "extra": "mean: 42.75806170000109 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 65.57658189961857,
            "unit": "iter/sec",
            "range": "stddev: 0.001477571692488089",
            "extra": "mean: 15.249346200000957 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "347dc6e809fcb8a59481b74893e3c04b19cd4e5e",
          "message": "Added version header",
          "timestamp": "2026-11-13T09:18:36-05:00",
          "tree_id": "65bb044a34c1a96410a7fab11db4b9b9a3c8f6e4",
          "url": "https://github.com/xgi-org/xgi/commit/347dc6e809fcb8a59481b74893e3c04b19cd4e5e"
        },
        "date": 1794579565897,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 178.4402081034246,
            "unit": "iter/sec",
            "range": "stddev: 0.00021021220088066438",
            "extra": "mean: 5.604118099999056 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 111.18920052206064,
            "unit": "iter/sec",
            "range": "stddev: 0.00029519325838882484",
            "extra": "mean: 8.993679200001026 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 68.1652822138812,
            "unit": "iter/sec",
            "range": "stddev: 0.0010675144602791994",
            "extra": "mean: 14.67022459999967 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 20.072049706311514,
            "unit": "iter/sec",
            "range": "stddev: 0.0744562551424876",
            "extra": "mean: 49.820522299999936 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 22.300068540375147,
            "unit": "iter/sec",
            "range": "stddev: 0.05436999896861181",
            "extra": "mean: 44.84291150000104 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1491.2265920260243,
            "unit": "iter/sec",
            "range": "stddev: 0.00012439782633819537",
            "extra": "mean: 670.5889000016896 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 19.098258899588448,
            "unit": "iter/sec",
            "range": "stddev: 0.10225184466141342",
            "extra": "mean: 52.36079399999909 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 24385.426293931694,
            "unit": "iter/sec",
            "range": "stddev: 0.000006799506440662513",
            "extra": "mean: 41.00809999982857 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 565.0939330209667,
            "unit": "iter/sec",
            "range": "stddev: 0.0001349899566248787",
            "extra": "mean: 1.769617300001869 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 13710.744425589866,
            "unit": "iter/sec",
            "range": "stddev: 0.0000131578237130519",
            "extra": "mean: 72.93549999616289 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 11986.900714847941,
            "unit": "iter/sec",
            "range": "stddev: 0.00001010631748659904",
            "extra": "mean: 83.42440000035367 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 456.03006040765945,
            "unit": "iter/sec",
            "range": "stddev: 0.00043125361594654235",
            "extra": "mean: 2.1928378999973575 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 11735.18843212932,
            "unit": "iter/sec",
            "range": "stddev: 0.000005688246571642472",
            "extra": "mean: 85.21379999848477 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 314.4321462346114,
            "unit": "iter/sec",
            "range": "stddev: 0.0002935581474790017",
            "extra": "mean: 3.180336399999817 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 16.89632083999211,
            "unit": "iter/sec",
            "range": "stddev: 0.08113216845347931",
            "extra": "mean: 59.18448219999988 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 16.6902479842387,
            "unit": "iter/sec",
            "range": "stddev: 0.08648865181724895",
            "extra": "mean: 59.91522719999978 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 24.712630107516983,
            "unit": "iter/sec",
            "range": "stddev: 0.002572366513282568",
            "extra": "mean: 40.46513850000224 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 69.51348388499353,
            "unit": "iter/sec",
            "range": "stddev: 0.0015533728272828378",
            "extra": "mean: 14.385698199998842 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8b2b79a7676d02df4f149eb1e9900bd8b90d2c94",
          "message": "Merge pull request #787 from xgi-org/dev\n\nv1.1-rc",
          "timestamp": "2026-11-13T10:53:36-05:00",
          "tree_id": "65bb044a34c1a96410a7fab11db4b9b9a3c8f6e4",
          "url": "https://github.com/xgi-org/xgi/commit/8b2b79a7676d02df4f149eb1e9900bd8b90d2c94"
        },
        "date": 1794585273955,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 121.34322484474025,
            "unit": "iter/sec",
            "range": "stddev: 0.00046774920788576535",
            "extra": "mean: 8.24108639999892 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 78.91592001159178,
            "unit": "iter/sec",
            "range": "stddev: 0.00020923742166376665",
            "extra": "mean: 12.67171439999828 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 50.63908679699034,
            "unit": "iter/sec",
            "range": "stddev: 0.0005386333132330308",
            "extra": "mean: 19.747591499999828 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 20.08105416297113,
            "unit": "iter/sec",
            "range": "stddev: 0.06289128360281415",
            "extra": "mean: 49.798182499998944 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 18.491563605955452,
            "unit": "iter/sec",
            "range": "stddev: 0.05009243168558673",
            "extra": "mean: 54.07871510000035 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1202.0288323483396,
            "unit": "iter/sec",
            "range": "stddev: 0.0001637561085154434",
            "extra": "mean: 831.9267999972624 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 21.374782125242593,
            "unit": "iter/sec",
            "range": "stddev: 0.08765646769325763",
            "extra": "mean: 46.78410260000021 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 19051.61081416577,
            "unit": "iter/sec",
            "range": "stddev: 0.000004682950423320424",
            "extra": "mean: 52.48899999870105 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 374.8831161303392,
            "unit": "iter/sec",
            "range": "stddev: 0.00014086496766691026",
            "extra": "mean: 2.6674981000006426 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 10254.864138375153,
            "unit": "iter/sec",
            "range": "stddev: 0.000008053684291355571",
            "extra": "mean: 97.51470000054496 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 9006.639694668514,
            "unit": "iter/sec",
            "range": "stddev: 0.00000989375432275683",
            "extra": "mean: 111.02920000141125 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 318.9299669977723,
            "unit": "iter/sec",
            "range": "stddev: 0.00040058264663468874",
            "extra": "mean: 3.135484599999927 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 7928.409632393551,
            "unit": "iter/sec",
            "range": "stddev: 0.000015544906533046515",
            "extra": "mean: 126.128699999839 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 202.5762308031388,
            "unit": "iter/sec",
            "range": "stddev: 0.00022781379944917992",
            "extra": "mean: 4.936413299997611 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 15.784904635561842,
            "unit": "iter/sec",
            "range": "stddev: 0.05882322906377458",
            "extra": "mean: 63.35166559999976 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 16.341986289240655,
            "unit": "iter/sec",
            "range": "stddev: 0.07313102101979874",
            "extra": "mean: 61.19207189999827 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 17.46958174589352,
            "unit": "iter/sec",
            "range": "stddev: 0.0020965495139511035",
            "extra": "mean: 57.242355000002476 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 44.76922126782361,
            "unit": "iter/sec",
            "range": "stddev: 0.0018923539499896694",
            "extra": "mean: 22.336774500000445 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "distinct": true,
          "id": "e218543bea7d1ec4b64400b3106cbe0af40b55a0",
          "message": "bump: v1.0.0 -> v1.1",
          "timestamp": "2026-11-13T13:33:36-05:00",
          "tree_id": "02f492eb1d4022f7d1eb9b154627e58a31d0f963",
          "url": "https://github.com/xgi-org/xgi/commit/e218543bea7d1ec4b64400b3106cbe0af40b55a0"
        },
        "date": 1794594875699,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 120.27290499451689,
            "unit": "iter/sec",
            "range": "stddev: 0.0006394278310231706",
            "extra": "mean: 8.314424600001047 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 97.51940285047073,
            "unit": "iter/sec",
            "range": "stddev: 0.0003217801519093646",
            "extra": "mean: 10.25436959999979 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 59.04600015250248,
            "unit": "iter/sec",
            "range": "stddev: 0.0012609842916297084",
            "extra": "mean: 16.93594820000044 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 14.026769992343803,
            "unit": "iter/sec",
            "range": "stddev: 0.11594947825012476",
            "extra": "mean: 71.2922504999959 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 18.675363838387522,
            "unit": "iter/sec",
            "range": "stddev: 0.06842435253366322",
            "extra": "mean: 53.54648019999928 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1268.6505909191499,
            "unit": "iter/sec",
            "range": "stddev: 0.0001418451387988836",
            "extra": "mean: 788.2390999995437 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 14.839535436293595,
            "unit": "iter/sec",
            "range": "stddev: 0.1322143592423778",
            "extra": "mean: 67.38755429999941 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 16966.118661752604,
            "unit": "iter/sec",
            "range": "stddev: 0.00000779896394760007",
            "extra": "mean: 58.94099999750324 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 417.36620721062843,
            "unit": "iter/sec",
            "range": "stddev: 0.0005441185681842057",
            "extra": "mean: 2.395977399999083 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 8656.442253931,
            "unit": "iter/sec",
            "range": "stddev: 0.000010992571822485068",
            "extra": "mean: 115.52090000321869 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8216.785084219484,
            "unit": "iter/sec",
            "range": "stddev: 0.000008029223850446275",
            "extra": "mean: 121.70210000022053 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 296.7743448076871,
            "unit": "iter/sec",
            "range": "stddev: 0.0003050430381342817",
            "extra": "mean: 3.3695634999986623 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8350.912002842588,
            "unit": "iter/sec",
            "range": "stddev: 0.000008768721548521293",
            "extra": "mean: 119.74740000368911 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 224.4940723012858,
            "unit": "iter/sec",
            "range": "stddev: 0.00017237764847092738",
            "extra": "mean: 4.454460600001653 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 14.593725026305604,
            "unit": "iter/sec",
            "range": "stddev: 0.09141868492377835",
            "extra": "mean: 68.52260120000011 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 14.63419905313456,
            "unit": "iter/sec",
            "range": "stddev: 0.10735401331497892",
            "extra": "mean: 68.33308719999991 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 24.08024556899482,
            "unit": "iter/sec",
            "range": "stddev: 0.003523461752751752",
            "extra": "mean: 41.527815700001725 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 64.497198480329,
            "unit": "iter/sec",
            "range": "stddev: 0.0012248049496929403",
            "extra": "mean: 15.504549400002077 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nicholas.landry.91@gmail.com",
            "name": "Nicholas Landry",
            "username": "nwlandry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c9891680372393a325657e45ace033050fb9a2f8",
          "message": "Merge pull request #788 from xgi-org/dev\n\nv1.1-rc",
          "timestamp": "2026-11-13T13:45:20-05:00",
          "tree_id": "02f492eb1d4022f7d1eb9b154627e58a31d0f963",
          "url": "https://github.com/xgi-org/xgi/commit/c9891680372393a325657e45ace033050fb9a2f8"
        },
        "date": 1794595574986,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 106.43244376777578,
            "unit": "iter/sec",
            "range": "stddev: 0.0010693181011364806",
            "extra": "mean: 9.395631299999962 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 96.51646966690143,
            "unit": "iter/sec",
            "range": "stddev: 0.000491676752784875",
            "extra": "mean: 10.360925999999893 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 55.83321599983151,
            "unit": "iter/sec",
            "range": "stddev: 0.0008167135701300034",
            "extra": "mean: 17.910485399999487 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 13.214643388430776,
            "unit": "iter/sec",
            "range": "stddev: 0.12116030799700205",
            "extra": "mean: 75.67362740000121 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 17.70065719442504,
            "unit": "iter/sec",
            "range": "stddev: 0.07048387739871778",
            "extra": "mean: 56.4950775000014 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1078.578545648066,
            "unit": "iter/sec",
            "range": "stddev: 0.00012498679714624663",
            "extra": "mean: 927.1462000008057 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 14.952072559333653,
            "unit": "iter/sec",
            "range": "stddev: 0.1307002696138284",
            "extra": "mean: 66.88036030000148 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 16373.257885359719,
            "unit": "iter/sec",
            "range": "stddev: 0.0000062182275225009545",
            "extra": "mean: 61.07520000000476 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 412.39344578147677,
            "unit": "iter/sec",
            "range": "stddev: 0.0006159480782732295",
            "extra": "mean: 2.424868800000013 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 8869.28186324447,
            "unit": "iter/sec",
            "range": "stddev: 0.000009106934867492497",
            "extra": "mean: 112.74869999837733 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 8078.9866365004145,
            "unit": "iter/sec",
            "range": "stddev: 0.000008516938266610397",
            "extra": "mean: 123.77790000073219 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 381.52389648200864,
            "unit": "iter/sec",
            "range": "stddev: 0.0006178157096012508",
            "extra": "mean: 2.621067800001242 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 9148.092988412494,
            "unit": "iter/sec",
            "range": "stddev: 0.00001676387247757862",
            "extra": "mean: 109.31240000147113 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 252.00831093162049,
            "unit": "iter/sec",
            "range": "stddev: 0.0004867817930713158",
            "extra": "mean: 3.9681231000010087 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 15.066845574610168,
            "unit": "iter/sec",
            "range": "stddev: 0.09638291767949735",
            "extra": "mean: 66.3708932999981 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 14.560017570329775,
            "unit": "iter/sec",
            "range": "stddev: 0.10379155121661425",
            "extra": "mean: 68.68123580000258 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 24.94338357033109,
            "unit": "iter/sec",
            "range": "stddev: 0.0026111820292809736",
            "extra": "mean: 40.09079189999909 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 65.58008080069106,
            "unit": "iter/sec",
            "range": "stddev: 0.0015445383149794037",
            "extra": "mean: 15.24853260000043 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1096704+leotrs@users.noreply.github.com",
            "name": "Leo Torres",
            "username": "leotrs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "53f645c422efb6f7a4fbc2ef49a51a64600773df",
          "message": "fix: send a User-Agent that names XGI in dataset downloads (#792)\n\nZenodo returns HTTP 403 to dataset downloads from some networks, which\nfails CI on unrelated PRs (issue #791). Zenodo announced that requests\nwith a generic User-Agent may be blocked, and requests from XGI carried\nthe default \"python-requests/x.y\".\n\nEvery request made by _get_with_retry now sends\n\"xgi/<version> (+https://github.com/xgi-org/xgi)\".\n\nThe error raised for a failed request now includes the URL and the\nstart of the response body, with HTML removed, so that a refusal\nstates the reason given by the host.\n\n\nClaude-Session: https://claude.ai/code/session_018B1YFcC23ybZASQcN7TaGj\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-28T10:23:55+01:00",
          "tree_id": "9a4af3020b4773677725f40eca6573f36aece1ba",
          "url": "https://github.com/xgi-org/xgi/commit/53f645c422efb6f7a4fbc2ef49a51a64600773df"
        },
        "date": 1798449902761,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 102.28084965068356,
            "unit": "iter/sec",
            "range": "stddev: 0.0004652169022804486",
            "extra": "mean: 9.777001300001587 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 62.09156710459769,
            "unit": "iter/sec",
            "range": "stddev: 0.00024104986279394405",
            "extra": "mean: 16.1052466000001 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 41.098185603876935,
            "unit": "iter/sec",
            "range": "stddev: 0.0007383967353071985",
            "extra": "mean: 24.331974400000433 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 19.228682770776057,
            "unit": "iter/sec",
            "range": "stddev: 0.05816893358571631",
            "extra": "mean: 52.00564239999892 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 16.538922427976193,
            "unit": "iter/sec",
            "range": "stddev: 0.039925354849512484",
            "extra": "mean: 60.46343130000196 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1194.4313222934318,
            "unit": "iter/sec",
            "range": "stddev: 0.00015867639860680957",
            "extra": "mean: 837.21849999705 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 22.114507028817577,
            "unit": "iter/sec",
            "range": "stddev: 0.08222687403718998",
            "extra": "mean: 45.21918569999741 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 17307.685651095468,
            "unit": "iter/sec",
            "range": "stddev: 0.000004346626300294938",
            "extra": "mean: 57.77779999931454 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 288.92849970212836,
            "unit": "iter/sec",
            "range": "stddev: 0.0007406418859121941",
            "extra": "mean: 3.461063899999317 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 11162.670244736732,
            "unit": "iter/sec",
            "range": "stddev: 0.00000778371397237642",
            "extra": "mean: 89.58429999950113 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 10613.705690724024,
            "unit": "iter/sec",
            "range": "stddev: 0.000005508710006299286",
            "extra": "mean: 94.2177999974092 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 248.08101274019626,
            "unit": "iter/sec",
            "range": "stddev: 0.00024981083603259764",
            "extra": "mean: 4.030941299998858 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 8430.388177060242,
            "unit": "iter/sec",
            "range": "stddev: 0.00000992398327011174",
            "extra": "mean: 118.61850000229879 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 181.1979708146337,
            "unit": "iter/sec",
            "range": "stddev: 0.0002530884465827457",
            "extra": "mean: 5.51882560000081 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 12.818477542090939,
            "unit": "iter/sec",
            "range": "stddev: 0.06145311018331305",
            "extra": "mean: 78.01238459999524 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 13.826472504941675,
            "unit": "iter/sec",
            "range": "stddev: 0.07247907338927334",
            "extra": "mean: 72.32502720000298 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 11.785637896259463,
            "unit": "iter/sec",
            "range": "stddev: 0.0030709112715706036",
            "extra": "mean: 84.84903480000696 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 33.800067651511135,
            "unit": "iter/sec",
            "range": "stddev: 0.002142599791363107",
            "extra": "mean: 29.585739600000238 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "angushushu@outlook.com",
            "name": "Shu Hu",
            "username": "angushushu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c7fb4cf0a48aeb01c1f1b651e7c61586519b4ec7",
          "message": "issue #789 fix: change node value in ttsv2 for nonuniform hypergraphs (#790)\n\n* fix: use the right node value in ttsv2 for nonuniform hypergraphs\n\nThe convolution branch for diagonal entries used the value of the node\nbeing processed instead of the value of each other node in the edge.\nThis made z_eigenvector_centrality wrong for some hypergraphs with mixed\nedge sizes.\n\n* test: cover ttsv2 on nonuniform hypergraphs\n\nCheck that ttsv2 agrees with ttsv1, and replace an expected centrality\nthat came from a run that had not converged.\n\n---------\n\nCo-authored-by: angushushu <23127549+angushushu@users.noreply.github.com>",
          "timestamp": "2026-12-28T10:48:42+01:00",
          "tree_id": "b68583f8b99e858d16d3b1a0827bfc4c22879052",
          "url": "https://github.com/xgi-org/xgi/commit/c7fb4cf0a48aeb01c1f1b651e7c61586519b4ec7"
        },
        "date": 1798451402118,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/algorithms.py::test_connected",
            "value": 105.93304053016122,
            "unit": "iter/sec",
            "range": "stddev: 0.0003421370942449839",
            "extra": "mean: 9.43992540000096 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/algorithms.py::test_clustering_coefficient",
            "value": 87.77086285761364,
            "unit": "iter/sec",
            "range": "stddev: 0.00021028497063658828",
            "extra": "mean: 11.39330260000122 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgelist",
            "value": 59.12358822996947,
            "unit": "iter/sec",
            "range": "stddev: 0.0007543390617009124",
            "extra": "mean: 16.913723099997924 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_edgedict",
            "value": 24.137260917534476,
            "unit": "iter/sec",
            "range": "stddev: 0.05098574265377793",
            "extra": "mean: 41.429721599999425 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_construct_from_df",
            "value": 23.477401586458516,
            "unit": "iter/sec",
            "range": "stddev: 0.03900610836874966",
            "extra": "mean: 42.59415150000194 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_memberships",
            "value": 1245.147194453079,
            "unit": "iter/sec",
            "range": "stddev: 0.00009847877235185087",
            "extra": "mean: 803.1178999999611 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_members",
            "value": 26.39157970104729,
            "unit": "iter/sec",
            "range": "stddev: 0.07152348593701512",
            "extra": "mean: 37.89087319999709 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_node_attributes",
            "value": 25008.50289263379,
            "unit": "iter/sec",
            "range": "stddev: 0.000003062121893057381",
            "extra": "mean: 39.98639999736042 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_attributes",
            "value": 499.99935000071304,
            "unit": "iter/sec",
            "range": "stddev: 0.0000626155789690849",
            "extra": "mean: 2.0000026000005278 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_degree",
            "value": 13404.017184467146,
            "unit": "iter/sec",
            "range": "stddev: 0.00001641577531664879",
            "extra": "mean: 74.60449999712182 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_nodestats_degree",
            "value": 12517.602878810701,
            "unit": "iter/sec",
            "range": "stddev: 0.000017378733001518094",
            "extra": "mean: 79.88750000151867 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_edge_size",
            "value": 374.3153491527923,
            "unit": "iter/sec",
            "range": "stddev: 0.00042319402994993603",
            "extra": "mean: 2.671544199999687 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_isolates",
            "value": 11651.100795570872,
            "unit": "iter/sec",
            "range": "stddev: 0.00000827615220374981",
            "extra": "mean: 85.82880000318482 usec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_singletons",
            "value": 256.26213689523826,
            "unit": "iter/sec",
            "range": "stddev: 0.0001229669198061959",
            "extra": "mean: 3.9022541999983673 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_copy",
            "value": 19.21426543307918,
            "unit": "iter/sec",
            "range": "stddev: 0.04757420346520959",
            "extra": "mean: 52.044664600001056 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/core.py::test_dual",
            "value": 19.560316362688752,
            "unit": "iter/sec",
            "range": "stddev: 0.05872561412311424",
            "extra": "mean: 51.123917500000005 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_erdos_renyi",
            "value": 19.494614783243527,
            "unit": "iter/sec",
            "range": "stddev: 0.002472732065204724",
            "extra": "mean: 51.29621750000126 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/generators.py::test_fast_erdos_renyi",
            "value": 53.64302208135804,
            "unit": "iter/sec",
            "range": "stddev: 0.0017087280925213283",
            "extra": "mean: 18.641753599999333 msec\nrounds: 10"
          }
        ]
      }
    ]
  }
}