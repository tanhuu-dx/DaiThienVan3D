// Đài Thiên Văn — service worker tự viết, không thư viện (3.14).
// MẪU: scripts/pwa-plugin.mjs điền VERSION, CORE, EXTRA (ba dòng const bên dưới) rồi ghi ra dist/sw.js khi `npm run build`.
// Đừng sửa dist/sw.js — sửa tệp này.
//
// Cách lưu:
//  • Lõi (mã JS/CSS, trang, biểu tượng, ảnh ≤ 600 KB): lưu ngay khi cài → mở được khi mất mạng.
//  • Dữ liệu lớn (ảnh nét cao, ảnh kính viễn vọng, Gaia, ô bản đồ): lưu lần đầu người dùng mở tới;
//    hoặc lưu hết một lần bằng nút "Lưu dữ liệu lớn" (tin nhắn 'cacheExtra').
//  • Trang (điều hướng): mạng trước (4 giây), mất mạng thì dùng bản đã lưu.
//  • manifest.json của photos/, gaia/, nebulae/: mạng trước, mất mạng dùng bản lưu.
//  • Font Google: lưu khi dùng lần đầu.
//  • Đổi phiên bản: bộ nhớ lõi cũ bị xóa khi bản mới kích hoạt (dữ liệu lớn giữ lại vì tên tệp không đổi).

const VERSION = "d4fed01b7dd1";
const CORE = ["./","assets/AmLich-D64h9Cfs.js","assets/AoAnh-vtbycqo4.js","assets/ApSuat-0IF1GdTS.js","assets/AppInstall-Ce8dXMp6.js","assets/BaoXoay-D_XbOzwX.js","assets/BenchPanel-B89eg-AC.js","assets/BodyModels-B4a6aGDP.js","assets/BufferGeometryUtils-DuEsT6c9.js","assets/CauVong-DldhkuQ6.js","assets/Cinema-SkBlPhkv.js","assets/ClassPanel-C2_xvvPx.js","assets/ClassPanel-ClyJTMCd.css","assets/Collection-B5l4SVIw.css","assets/Collection-Z0crwC3u.js","assets/DaoSanHo-B4K8Cjak.js","assets/DemToi-2x8IbiAt.js","assets/DenPho-CG7fGbvE.js","assets/DiaDet-CtGTQ_t0.js","assets/DoDayBien-DwMnuMY-.js","assets/DoTraiDat-CiY0s8O-.js","assets/DongDat-DIEWXMNw.js","assets/DongHo-BuQ65OE9.js","assets/DongHoNang-1sN1D2jT.js","assets/DongRut-Bi75cT2e.js","assets/Doppler-BhxV4LeR.js","assets/Drake-Bdh4fYSU.js","assets/DsoArt-OhcDLRjo.js","assets/EarthHistory-WjW2aNjF.js","assets/EarthHistoryUI-CPwec2hK.js","assets/EclipsePanel-Bl5sFFz1.js","assets/EclipseView-__9Jk-YY.js","assets/ElNino-DXqbDD39.js","assets/ElementTable-C8kCte9l.js","assets/EuropaDive-jARbAbm8.js","assets/EuropaPanel-V4lM7_91.js","assets/Exo3DPanel-B0nwNvet.js","assets/ExoPanel-QFsgv-3g.js","assets/FlowStreaks-D1IJLrfd.js","assets/GaiaBHCloseup-DpWcS-bs.js","assets/GalaxyData-C8kV5IN-.js","assets/GalaxyField-BdZRjQci.js","assets/GalaxyVolume-pMRsaJBV.js","assets/Genesis-D13L9LD4.js","assets/GenesisUI-BGm9Dbz9.js","assets/GianThoiGian-DekwVIrE.js","assets/GioLao-DKo5HmS6.js","assets/GravityLab-BvYATHy_.js","assets/GravityPanel-DnVSd_tF.js","assets/Habitability-DngiuH6c.js","assets/HimalayaPanel-pMN4SrsG.js","assets/HimalayaView-DujM-2bd.js","assets/HoTron-D9dwvg9R.js","assets/HypoPanel-CFq1trIs.js","assets/HypothesisLab-BWBVYbhk.js","assets/Intro-TAT86s1_.js","assets/IntroScore-Dz2zQ45V.js","assets/IntroTrack-BDBlUW5L.js","assets/KinhTo-PihF9UXi.js","assets/LabShaders-g1GdM_zD.js","assets/LabSystem-6Qw8FQ7v.js","assets/Lagrange-BcAgpQ03.js","assets/LaiXe-Pt_muef1.js","assets/Landing-xWziBelE.js","assets/LaniakeaFlow-18rcGz6w.js","assets/LaniakeaText-inltlSWX.js","assets/MauNuoc-CltQ1MAF.js","assets/MayNang-CGwqbz8X.js","assets/MergerLab-COW9KuG1.js","assets/MergerPanel-Cs2Uo_ZM.js","assets/MoonPhases-CA7L_EQR.js","assets/MuaSaoBang-BAUeBDAg.js","assets/MuonDa-DRW7gnKU.js","assets/NearStarCloseup-CE-84GMF.js","assets/NebulaLayer-MPMwT9vy.js","assets/NebulaPanel-BliQULNk.js","assets/NewsPanel-CCSBKGeB.js","assets/NewsPanel-Ckph09iy.css","assets/NgaySao-BgXwY5Xt.js","assets/NhaKinh-DZ28mpzR.js","assets/NightSound-BewCpJ0Y.js","assets/NomAm-DoTp251v.js","assets/NoonPanel-Brodehua.js","assets/NoonShadow-CGu6PJ_X.js","assets/NuocLu-DRC6puAl.js","assets/NuocSoi-2ae6ads6.js","assets/OceanLab-CFiAJIkQ.js","assets/OceanPanel-D6DzVP5x.js","assets/OpenSea-CNs5NNfs.js","assets/PaceReport-Bt-4RtJe.js","assets/PelagicPanel-BPYHQLcc.js","assets/PhasesPanel-C6JiIB8_.js","assets/PhenomenaPanel-DLNA0fqp.js","assets/PinMatTroi-dki-GSIL.js","assets/PlanetDetail-CrY6CDEZ.js","assets/Postcard-CHVXnhxp.css","assets/Postcard-DtLcw5Z2.js","assets/QuanTinh-B8w-APEJ.js","assets/QuangPho-BmvB_F85.js","assets/RacVuTru-C25c2-wo.js","assets/RedMoon-6kwog5T6.js","assets/RedMoonPanel-CrnhGseG.js","assets/Reef-BYXcWJ2i.js","assets/ReefUI-DqqdTgOP.js","assets/SanHo-D0c1JL8k.js","assets/SeaCoast-Pnm_3_2y.js","assets/SetSam-Cjhziytp.js","assets/SgrA-BgloljdW.js","assets/SkyDome-BaOOARWf.js","assets/SkyUI-BQRljcwu.js","assets/SolarZenith-CDdzVXlh.js","assets/SongThan--gBLgqYB.js","assets/SpaceMusic-DqViIru6.js","assets/StarLab-jRAFF_yB.js","assets/StarPanel-B15rVsUB.js","assets/StarSphere-Ce_2GHzf.js","assets/StarSurface-DYZXNSzs.js","assets/StartNotice-Qgl88Yxt.js","assets/StructureLab-BgddczsH.js","assets/StructurePanel-C4jwh75V.js","assets/SunFormula-PelCbSRw.js","assets/SunriseFx-D1X-aAsr.js","assets/SurfSound-xPELn1_3.js","assets/TenLua-DEArNVNc.js","assets/ThauKinh-Cyk7sVbf.js","assets/ThuocDo-D8I9ekdm.js","assets/TidalLab-BnmJgv31.js","assets/TideShow-EAKxXifj.js","assets/ToiHoa-VG63OD2s.js","assets/TrangMoc-ClnfuRDM.js","assets/TuTruong-BLMViuQL.js","assets/TuoiDa-BFJmmi3b.js","assets/VeKhiQuyen-BREybE4S.js","assets/VeTinh-Chg6UMcY.js","assets/VnProvinces-nvsgldfC.js","assets/VuTruNo-deLXxFmV.js","assets/WaterSound-CTSjVSzT.js","assets/WavesPanel-C__9aZjG.js","assets/WeatherLayer-DmRKgVvL.js","assets/WeatherUI-C6xtGqZ6.js","assets/ZenView-Bre3jV1P.js","assets/ZenithPanel-DYM8Lgro.js","assets/amlich-b1Fumf7v.js","assets/astro--tPh60Oy.js","assets/atmosphere-Bze8kElS.js","assets/beasts-2vlaiRwI.js","assets/bench-Bx77hrZY.css","assets/bodies-D-oPXL8X.js","assets/chunks-D9KyNNbz.js","assets/common-lN0xVg9P.js","assets/cosmosInfo-CSWAQxnC.js","assets/countries-BRoqerX0.js","assets/curriculum-BpwH9-x6.js","assets/earthHistory-D1EgpEEL.js","assets/eclipse-DzY-TfHD.js","assets/eclipses-DKF3xPYj.js","assets/eclipsesVN-CNrCpNQv.js","assets/europa-Dg3nxcdQ.js","assets/exoBundle-OrQqHT3l.js","assets/features-B9K-vQ8H.js","assets/genesis-1vGUBDX0.js","assets/himalaya-Bjlais65.js","assets/hooks-C06MVcpP.js","assets/index-BLFLnimf.css","assets/index-D6gIo2Th.js","assets/kit-B5APjB0x.js","assets/kit-DyC37UNX.js","assets/labSheet-BsQTK4Ux.js","assets/labs-B6M55fwT.js","assets/names-D8k8kHeu.js","assets/nebulae-Bvjh6H2J.js","assets/noise3D-CaZTtCQx.js","assets/pelagic-DSC-QEiD.js","assets/phases-DKr7k7-t.js","assets/planetSecrets-D5MIL9i3.js","assets/postcards-BQJJKD1W.js","assets/preload-helper-CRzLMJPS.js","assets/questions-CUYW2uL3.js","assets/questionsNear-D8IB4iHj.js","assets/quizBank-JRQk0F-9.js","assets/redmoon-DJX3lr-b.js","assets/roomAsk-DOGTZWxV.js","assets/sea-xQMIkVMn.js","assets/space-nR4qVgji.js","assets/starColor-CY6fu7AK.js","assets/starTimeline-CwRqJuek.js","assets/stars-BdA6GiCd.js","assets/sunpos-CkExaUAA.js","assets/three.core-BJW1tNk1.js","assets/tideDemos-CPYQI8qO.js","assets/tidePorts-CvCFwJtz.js","assets/transit-SQWWOHoH.js","assets/waves-DDYo5Wn9.js","assets/yard-roWyDMqQ.js","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest","textures/badge_ask-bronze.webp","textures/badge_ask-gold.webp","textures/badge_ask-silver.webp","textures/badge_body-bronze.webp","textures/badge_body-gold.webp","textures/badge_body-silver.webp","textures/badge_forge-bronze.webp","textures/badge_forge-gold.webp","textures/badge_forge-silver.webp","textures/badge_geo-bronze.webp","textures/badge_geo-gold.webp","textures/badge_geo-silver.webp","textures/badge_guess-bronze.webp","textures/badge_guess-gold.webp","textures/badge_guess-silver.webp","textures/badge_level-bronze.webp","textures/badge_level-gold.webp","textures/badge_level-silver.webp","textures/badge_mode-bronze.webp","textures/badge_mode-gold.webp","textures/badge_mode-silver.webp","textures/badge_quiz-bronze.webp","textures/badge_quiz-gold.webp","textures/badge_quiz-silver.webp","textures/badge_secret-bronze.webp","textures/badge_secret-gold.webp","textures/badge_secret-silver.webp","textures/badge_sp-low.webp","textures/badge_sp-night.webp","textures/badge_sp-vn.webp","textures/badge_sp-zenith.webp","textures/badge_try-bronze.webp","textures/badge_try-gold.webp","textures/badge_try-silver.webp","textures/badge_wx-bronze.webp","textures/badge_wx-gold.webp","textures/badge_wx-silver.webp","textures/bgstars.bin","textures/borders.bin","textures/cmb_model.webp","textures/countries_id.webp","textures/earth_clouds_2k.webp","textures/earth_day.webp","textures/earth_day_2k.webp","textures/earth_night.webp","textures/earth_night_2k.webp","textures/earth_normal.webp","textures/earth_specular.webp","textures/flare0.webp","textures/flare3.webp","textures/jupitermap.webp","textures/lab_am-lich.webp","textures/lab_ao-anh.webp","textures/lab_ap-suat.webp","textures/lab_bao-xoay.webp","textures/lab_cau-vong.webp","textures/lab_dao-san-ho.webp","textures/lab_dem-toi.webp","textures/lab_den-pho.webp","textures/lab_dia-det.webp","textures/lab_do-day-bien.webp","textures/lab_do-trai-dat.webp","textures/lab_dong-dat.webp","textures/lab_dong-ho-nang.webp","textures/lab_dong-ho.webp","textures/lab_dong-rut.webp","textures/lab_doppler.webp","textures/lab_drake.webp","textures/lab_el-nino.webp","textures/lab_gian-thoi-gian.webp","textures/lab_gio-lao.webp","textures/lab_ho-tron.webp","textures/lab_kinh-to.webp","textures/lab_lagrange.webp","textures/lab_lai-xe.webp","textures/lab_mau-nuoc.webp","textures/lab_may-nang.webp","textures/lab_mua-sao-bang.webp","textures/lab_muon-da.webp","textures/lab_ngay-sao.webp","textures/lab_nha-kinh.webp","textures/lab_nom-am.webp","textures/lab_nuoc-lu.webp","textures/lab_nuoc-soi.webp","textures/lab_pin-mat-troi.webp","textures/lab_quan-tinh.webp","textures/lab_quang-pho.webp","textures/lab_rac-vu-tru.webp","textures/lab_san-ho.webp","textures/lab_set-sam.webp","textures/lab_song-than.webp","textures/lab_ten-lua.webp","textures/lab_thau-kinh.webp","textures/lab_thuoc-do.webp","textures/lab_toi-hoa.webp","textures/lab_trang-moc.webp","textures/lab_tu-truong.webp","textures/lab_tuoi-da.webp","textures/lab_ve-khi-quyen.webp","textures/lab_ve-tinh.webp","textures/lab_vu-tru-no.webp","textures/m_ariel.webp","textures/m_callisto.webp","textures/m_charon.webp","textures/m_deimos.webp","textures/m_dione.webp","textures/m_enceladus.webp","textures/m_europa.webp","textures/m_ganymede.webp","textures/m_iapetus.webp","textures/m_io.webp","textures/m_mimas.webp","textures/m_miranda.webp","textures/m_oberon.webp","textures/m_phobos.webp","textures/m_rhea.webp","textures/m_tethys.webp","textures/m_titan.webp","textures/m_titania.webp","textures/m_triton.webp","textures/m_umbriel.webp","textures/marsmap1k.webp","textures/mercurymap.webp","textures/milkyway_model.webp","textures/moon.webp","textures/neptune_ring.webp","textures/neptunemap.webp","textures/plutomap1k.webp","textures/saturn_ring.webp","textures/saturnmap.webp","textures/sky_nx.webp","textures/sky_ny.webp","textures/sky_nz.webp","textures/sky_px.webp","textures/sky_py.webp","textures/sky_pz.webp","textures/telestars.bin","textures/uranusmap.webp","textures/uranusringcolour.webp","textures/venusmap.webp","thumbs/ask.webp","thumbs/baydaybien.webp","thumbs/beca.webp","thumbs/bench.webp","thumbs/cinema.webp","thumbs/class.webp","thumbs/collide.webp","thumbs/dongbien.webp","thumbs/earthhist.webp","thumbs/eclipse.webp","thumbs/elnino.webp","thumbs/europa.webp","thumbs/exo.webp","thumbs/forge.webp","thumbs/gaia.webp","thumbs/genesis.webp","thumbs/gravity.webp","thumbs/growth.webp","thumbs/guess.webp","thumbs/himalaya.webp","thumbs/hypo.webp","thumbs/land.webp","thumbs/laniakea.webp","thumbs/mariana.webp","thumbs/merger.webp","thumbs/moontorn.webp","thumbs/nebula.webp","thumbs/news.webp","thumbs/noon.webp","thumbs/ocean.webp","thumbs/pelagic.webp","thumbs/phases.webp","thumbs/phen.webp","thumbs/photos.webp","thumbs/polglobe.webp","thumbs/postcard.webp","thumbs/quiz.webp","thumbs/redmoon.webp","thumbs/scope.webp","thumbs/secret.webp","thumbs/sky.webp","thumbs/stars.webp","thumbs/suutap.webp","thumbs/tour.webp","thumbs/waves.webp","thumbs/weather.webp","thumbs/web.webp","thumbs/zenith.webp"];
const EXTRA = [["asteroids/67p.bin.gz",324224],["asteroids/67p.webp",16482],["asteroids/NGUON.md",4203],["asteroids/arrokoth.bin.gz",95190],["asteroids/arrokoth.webp",8462],["asteroids/bennu.bin.gz",249915],["asteroids/bennu.webp",263400],["asteroids/ceres.webp",677886],["asteroids/ceres_n.webp",609690],["asteroids/data.json",3116],["asteroids/didymos.bin.gz",162785],["asteroids/didymos.webp",5676],["asteroids/dimorphos.bin.gz",133370],["asteroids/dimorphos.webp",6684],["asteroids/eros.bin.gz",243901],["asteroids/eros.webp",108986],["asteroids/halley.bin.gz",48910],["asteroids/ida.bin.gz",204535],["asteroids/ida.webp",13296],["asteroids/itokawa.bin.gz",244318],["asteroids/itokawa.webp",142378],["asteroids/kleopatra.bin.gz",28461],["asteroids/psyche.bin.gz",23493],["asteroids/ryugu.bin.gz",262627],["asteroids/ryugu.webp",12932],["asteroids/vesta.bin.gz",598639],["asteroids/vesta.webp",89836],["gaia/cepheids.bin",2080],["gaia/cepheids.json",572],["gaia/manifest.json",1028],["gaia/near.bin",2479936],["gaia/near.json",447],["gaia/ob.bin",339232],["gaia/ob.json",446],["gaia/sky_equ.webp",178164],["gaia/sky_gal.webp",164226],["galaxies/deep.bin",920286],["galaxies/flow.bin",1558207],["galaxies/flow.json",154],["galaxies/manifest.json",333],["galaxies/near.bin",695728],["himalaya/far-h.webp",1381318],["himalaya/manifest.json",717],["himalaya/mid-h.webp",1614476],["himalaya/near-c.webp",1780642],["himalaya/near-c2.webp",613390],["himalaya/near-h.webp",1121816],["nebulae/art-cats-eye.webp",24968],["nebulae/art-eagle.webp",28030],["nebulae/art-ring.webp",14048],["nebulae/art-veil.webp",48714],["nebulae/carina.webp",215554],["nebulae/carina_nho.webp",30908],["nebulae/crab.webp",483882],["nebulae/crab_nho.webp",67590],["nebulae/helix.webp",264528],["nebulae/helix_nho.webp",34052],["nebulae/horsehead.webp",33212],["nebulae/horsehead_nho.webp",15162],["nebulae/lagoon.webp",123362],["nebulae/lagoon_nho.webp",16830],["nebulae/manifest.json",3937],["nebulae/orion.webp",34610],["nebulae/orion_nho.webp",9832],["nebulae/pleiades.webp",357886],["nebulae/pleiades_nho.webp",36396],["nebulae/rosette.webp",47234],["nebulae/rosette_nho.webp",30304],["nebulae/southern-ring.webp",107032],["nebulae/southern-ring_nho.webp",16904],["nebulae/tarantula.webp",139354],["nebulae/tarantula_nho.webp",41606],["ocean/bien-dong-e.webp",792450],["ocean/bien-dong-r.webp",1157906],["ocean/dai-tay-duong-e.webp",790508],["ocean/dai-tay-duong-r.webp",909462],["ocean/dong-1.webp",763624],["ocean/dong-7.webp",766382],["ocean/elev.webp",2281400],["ocean/hawaii-e.webp",577718],["ocean/hawaii-r.webp",706182],["ocean/manifest.json",712],["ocean/mariana-e.webp",792904],["ocean/mariana-r.webp",897378],["ocean/relief.webp",3131790],["photos/manifest.json",3717],["photos/roman/abell-3128.webp",953908],["photos/roman/abell-3128_nho.webp",31424],["photos/roman/carina.webp",1276948],["photos/roman/carina_nho.webp",50338],["photos/roman/fornax-a.webp",1071124],["photos/roman/fornax-a_nho.webp",22086],["photos/roman/lmc.webp",2212532],["photos/roman/lmc_nho.webp",46144],["photos/roman/milky-way-core.webp",3831976],["photos/roman/milky-way-core_nho.webp",66820],["photos/roman/orion.webp",671144],["photos/roman/orion_nho.webp",29684],["planets/NGUON.md",4154],["planets/ariel_2k.webp",88686],["planets/callisto_2k.webp",248858],["planets/charon_2k.webp",95202],["planets/charon_n.webp",151074],["planets/deimos_2k.webp",28062],["planets/deimos_h.webp",1818],["planets/dione_2k.webp",265284],["planets/enceladus_2k.webp",255878],["planets/europa_2k.webp",180674],["planets/ganymede_2k.webp",135530],["planets/iapetus_2k.webp",201990],["planets/io_2k.webp",109036],["planets/jupiter_4k.webp",401638],["planets/mars_4k.webp",309460],["planets/mars_n.webp",98542],["planets/mars_n4.webp",350128],["planets/mercury_4k.webp",757194],["planets/mercury_n.webp",198610],["planets/mercury_n4.webp",593748],["planets/mimas_2k.webp",148330],["planets/miranda_2k.webp",63054],["planets/moon_4k.webp",449280],["planets/moon_n.webp",583978],["planets/moon_n4.webp",1742014],["planets/oberon_2k.webp",77502],["planets/phobos_2k.webp",136982],["planets/phobos_h.webp",2024],["planets/pluto_4k.webp",422074],["planets/pluto_n.webp",262132],["planets/rhea_2k.webp",312728],["planets/saturn_4k.webp",83432],["planets/tethys_2k.webp",274710],["planets/titania_2k.webp",110626],["planets/triton_2k.webp",106662],["planets/umbriel_2k.webp",72192],["planets/venus_radar.webp",120772],["postcards/alien-nho.webp",2878],["postcards/alien.webp",58760],["postcards/andromeda-nho.webp",568],["postcards/andromeda.webp",30788],["postcards/antennae-nho.webp",3602],["postcards/antennae.webp",162838],["postcards/dawn-nho.webp",3662],["postcards/dawn.webp",48956],["postcards/europa-nho.webp",2878],["postcards/europa.webp",74708],["postcards/everest-nho.webp",5736],["postcards/everest.webp",105972],["postcards/hat-nho.webp",556],["postcards/hat.webp",36106],["postcards/jupiter-nho.webp",970],["postcards/jupiter.webp",22710],["postcards/mars-nho.webp",930],["postcards/mars.webp",26290],["postcards/milkyway-nho.webp",1688],["postcards/milkyway.webp",58646],["postcards/moon-nho.webp",1130],["postcards/moon.webp",32054],["postcards/neptune-nho.webp",758],["postcards/neptune.webp",17852],["postcards/reef-nho.webp",6716],["postcards/reef.webp",223852],["postcards/saturn-nho.webp",1546],["postcards/saturn.webp",26798],["postcards/sky-nho.webp",894],["postcards/sky.webp",31284],["postcards/sun-nho.webp",1692],["postcards/sun.webp",46020],["postcards/sunrise-nho.webp",2902],["postcards/sunrise.webp",105216],["postcards/vietnam-nho.webp",9566],["postcards/vietnam.webp",210446],["postcards/whale-nho.webp",980],["postcards/whale.webp",21020],["reef/sand.webp",256896],["reef/sand_n.webp",350622],["textures/earth_clouds.webp",1008670],["textures/earth_day_8k.webp",3602300],["textures/earth_vn.webp",1598478],["textures/paleodem_atlas.webp",1767742]];
const CORE_CACHE = 'dtv-core-' + VERSION;
const DATA_CACHE = 'dtv-data';
const FONT_CACHE = 'dtv-fonts';
const MAP_CACHE = 'dtv-map'; // ô ảnh vệ tinh, ô độ cao từ máy chủ ngoài: xem lại chỗ cũ thì hiện ngay
const MAP_MAX = 900; // ~35 MB
const MAP_HOSTS = /^https:\/\/(tiles\.maps\.eox\.at\/wmts\/|s3\.amazonaws\.com\/elevation-tiles-prod\/)/;
const TILE_MAX = 600; // ô bản đồ địa hình giữ tối đa chừng này, cũ nhất bị bỏ trước
const BASE = new URL('./', self.location).href;
const DATA_DIRS = ['textures/', 'photos/', 'gaia/', 'nebulae/', 'planets/', 'asteroids/', 'galaxies/', 'structure/', 'ocean/', 'enso/', 'reef/', 'himalaya/', 'audio/', 'postcards/', 'tiles/', 'icons/'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then((c) => c.addAll(CORE.map((u) => new Request(BASE + u, { cache: 'reload' })))),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('dtv-core-') && k !== CORE_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  const d = event.data || {};
  if (d === 'skipWaiting' || d.type === 'skipWaiting') self.skipWaiting();
  else if (d.type === 'info') event.source && event.source.postMessage({ type: 'info', version: VERSION, core: CORE.length, extra: EXTRA.length, extraBytes: EXTRA.reduce((a, e) => a + e[1], 0) });
  else if (d.type === 'cacheExtra') event.waitUntil(cacheExtra(event.source));
});

/** Lưu toàn bộ dữ liệu lớn (bấm nút trong bảng "Cài đặt & dùng khi mất mạng"), báo tiến độ về trang. */
async function cacheExtra(client) {
  const c = await caches.open(DATA_CACHE);
  let done = 0, bytes = 0, failed = 0;
  const total = EXTRA.length, totalBytes = EXTRA.reduce((a, e) => a + e[1], 0);
  for (const [u, size] of EXTRA) {
    const url = BASE + u;
    try {
      if (!(await c.match(url, { ignoreVary: true }))) {
        const r = await fetch(url, { cache: 'reload' });
        if (!r.ok) throw new Error(r.status);
        await c.put(url, r);
      }
      bytes += size;
    } catch {
      failed++;
    }
    done++;
    if (client) client.postMessage({ type: 'extraProgress', done, total, bytes, totalBytes, failed });
  }
}

async function trimTiles() {
  const c = await caches.open(DATA_CACHE);
  const tiles = (await c.keys()).filter((r) => r.url.startsWith(BASE + 'tiles/'));
  for (const r of tiles.slice(0, Math.max(0, tiles.length - TILE_MAX))) await c.delete(r);
}

let mapPuts = 0;
async function trimMap() {
  if (++mapPuts % 60) return; // đếm lại sau mỗi 60 ô mới, đỡ tốn máy
  const c = await caches.open(MAP_CACHE), keys = await c.keys();
  for (const r of keys.slice(0, Math.max(0, keys.length - MAP_MAX))) await c.delete(r);
}

const timeout = (ms) => new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));

async function networkFirst(req, cacheName, fallbackUrl, ms) {
  try {
    const r = await (ms ? Promise.race([fetch(req), timeout(ms)]) : fetch(req));
    if (r.ok && cacheName) (await caches.open(cacheName)).put(req, r.clone());
    return r;
  } catch (e) {
    const hit = (await caches.match(req, { ignoreSearch: true, ignoreVary: true })) || (fallbackUrl && (await caches.match(fallbackUrl, { ignoreVary: true })));
    if (hit) return hit;
    throw e;
  }
}

async function cacheFirst(req, cacheName, after) {
  const hit = await caches.match(req, { ignoreVary: true }); // máy chủ hay gửi Vary: Origin — yêu cầu mô-đun có Origin, bản lưu thì không
  if (hit) return hit;
  const r = await fetch(req);
  if (cacheName && (r.ok || r.type === 'opaque')) {
    await (await caches.open(cacheName)).put(req, r.clone());
    if (after) after();
  }
  return r;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(cacheFirst(req, FONT_CACHE));
    return;
  }
  if (req.mode === 'cors' && MAP_HOSTS.test(req.url)) {
    event.respondWith(cacheFirst(req, MAP_CACHE, trimMap));
    return;
  }
  if (!req.url.startsWith(BASE)) return; // máy chủ khác (thời tiết, ô vệ tinh, ISS…): để trình duyệt tự lo
  const rel = url.pathname.slice(new URL(BASE).pathname.length);
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req, null, BASE + 'index.html', 4000));
    return;
  }
  if (/^(photos|gaia|nebulae)\/manifest\.json$/.test(rel)) {
    event.respondWith(networkFirst(req, DATA_CACHE));
    return;
  }
  const dataDir = DATA_DIRS.some((d) => rel.startsWith(d));
  event.respondWith(cacheFirst(req, dataDir ? DATA_CACHE : null, rel.startsWith('tiles/') ? () => trimTiles() : null));
});
