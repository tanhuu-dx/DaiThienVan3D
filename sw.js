// Đài Thiên Văn — service worker tự viết, không thư viện (3.14).
// MẪU: scripts/pwa-plugin.mjs điền VERSION, CORE, EXTRA (ba dòng const bên dưới) rồi ghi ra dist/sw.js khi `npm run build`.
// Đừng sửa dist/sw.js — sửa tệp này.
//
// Cách lưu:
//  • Lõi (mã JS/CSS, trang, biểu tượng, ảnh ≤ 600 KB): lưu ngay khi cài → mở được khi mất mạng.
//  • Dữ liệu lớn (ảnh nét cao, ảnh kính viễn vọng, Gaia, ô bản đồ): lưu lần đầu người dùng mở tới;
//    hoặc lưu hết một lần bằng nút "Lưu dữ liệu lớn" (tin nhắn 'cacheExtra').
//  • Trang (điều hướng): mạng trước (4 giây), mất mạng thì dùng bản đã lưu.
//  • Bảng kê .json trong mọi thư mục dữ liệu, và cả enso/ (dài thêm mỗi tháng): mạng trước, mất mạng dùng bản lưu.
//    Đừng để bảng kê lưu mãi: máy giữ bảng cũ mà mã mới cần mục mới thì cảnh đen thui (sóng thần, 30/12/2026).
//  • Font Google: lưu khi dùng lần đầu.
//  • Đổi phiên bản: bộ nhớ lõi cũ bị xóa khi bản mới kích hoạt ; dữ liệu lớn giữ lại,
//    trừ tệp đã thay nội dung mà giữ tên cũ (`dropStale`: khác cỡ với danh sách EXTRA).

const VERSION = "63a79c778823";
const CORE = ["./","assets/AmLich-D64h9Cfs.js","assets/AoAnh-vtbycqo4.js","assets/ApSuat-0IF1GdTS.js","assets/AppInstall-lIssBYXt.js","assets/BaoXoay-D_XbOzwX.js","assets/BenchPanel-I5YGivI-.js","assets/BigBang-TXRe0L4T.js","assets/BirthPanel-l9gff5TY.js","assets/BodyModels-B4a6aGDP.js","assets/BufferGeometryUtils-1DWQCU1W.js","assets/CauVong-DldhkuQ6.js","assets/Cinema-BNx0VK6Y.js","assets/ClassPanel-B9y7IDsa.js","assets/ClassPanel-ClyJTMCd.css","assets/Collection-B5l4SVIw.css","assets/Collection-CwoRdBHb.js","assets/DaoSanHo-B4K8Cjak.js","assets/DeepSound--Of3xv06.js","assets/DemToi-2x8IbiAt.js","assets/DenPho-CG7fGbvE.js","assets/DiaDet-CtGTQ_t0.js","assets/DoDayBien-DwMnuMY-.js","assets/DoTraiDat-CiY0s8O-.js","assets/DongDat-DVetx2kc.js","assets/DongHo-DfTHrqod.js","assets/DongHoNang-p10gHmsd.js","assets/DongRut-Bi75cT2e.js","assets/Doppler-BhxV4LeR.js","assets/Drake-Bdh4fYSU.js","assets/DsoArt-QU3bMIpr.js","assets/EarthHistory-bzjdPT1f.js","assets/EarthHistoryUI-iPcAa3DW.js","assets/EclipsePanel-DxhyQrAn.js","assets/EclipseView-DJy-dHay.js","assets/ElNino-DXqbDD39.js","assets/ElementTable-CeJDLIxX.js","assets/EnceladusDive-Dca9A7rm.js","assets/EnceladusPanel-C7YrCE5E.js","assets/EuropaDive-CkeiTJo9.js","assets/EuropaPanel-CWc463jg.js","assets/Exo3DPanel-BRupY4SV.js","assets/ExoPanel-DeiC6jEt.js","assets/FlowStreaks-Dg14DqMM.js","assets/GaiaBHCloseup-D-r4FOxV.js","assets/GalaxyData-Q35SaI-J.js","assets/GalaxyField-DH8hJCk-.js","assets/GalaxyVolume-DaCpABw0.js","assets/Genesis-DhPZh63T.js","assets/GenesisUI-CHeEnjga.js","assets/GianThoiGian-DekwVIrE.js","assets/GioLao-DKo5HmS6.js","assets/GravityLab-CUcykqiV.js","assets/GravityPanel-DQS7mpml.js","assets/GuidedRoom-Cwuzrh4h.js","assets/Habitability-DngiuH6c.js","assets/HimalayaPanel-DN2AmnYe.js","assets/HimalayaView-BJvoAav1.js","assets/HoTron-D9dwvg9R.js","assets/HypoPanel-BVB-b5ry.js","assets/HypothesisLab-d7DOTlSJ.js","assets/Intro-DxOgqD6h.js","assets/IntroScore-Dz2zQ45V.js","assets/IntroTrack-BDBlUW5L.js","assets/KinhTo-BzsKIn21.js","assets/LabShaders-LNcqqFws.js","assets/LabSystem-D_PHdwIl.js","assets/Lagrange-DA1Nd6Gp.js","assets/LaiXe-BwaU08uY.js","assets/Landing-uW_xatDw.js","assets/LaniakeaFlow-DrxPzqCA.js","assets/LaniakeaText-BiEHOAaL.js","assets/MauNuoc-CltQ1MAF.js","assets/MayNang-CGwqbz8X.js","assets/MergerLab-HX_o3ocY.js","assets/MergerPanel-Dm9uhK40.js","assets/MoonPhases-DiGtCbxr.js","assets/MuaSaoBang-BAUeBDAg.js","assets/MuonDa-BenEkDrN.js","assets/NearStarCloseup-BZTmT3RN.js","assets/NebulaLayer-YG1NrVnS.js","assets/NebulaPanel-B_f4SUL5.js","assets/NewsPanel-Ckph09iy.css","assets/NewsPanel-DP4tTxdj.js","assets/NgaySao-BHCkvvhj.js","assets/NhaKinh-DZ28mpzR.js","assets/NightSound-B_STcorV.js","assets/NomAm-DoTp251v.js","assets/NoonPanel-CWKhQpvW.js","assets/NoonShadow-pI2o72Nc.js","assets/NuocLu-DRC6puAl.js","assets/NuocSoi-2ae6ads6.js","assets/OceanLab-X3bf4fl9.js","assets/OceanPanel-7HkFGf2h.js","assets/OpenSea-DHoTr_4y.js","assets/PaceReport-Bt-4RtJe.js","assets/PelagicPanel-MhuiT4jX.js","assets/PhasesPanel-FeR6823y.js","assets/PhenomenaPanel-1mRuu2bM.js","assets/PinMatTroi-dki-GSIL.js","assets/PlanetDetail-BUwRbs-n.js","assets/Postcard-CHVXnhxp.css","assets/Postcard-DCwc5FZI.js","assets/QuanTinh-B8w-APEJ.js","assets/QuangPho-BmvB_F85.js","assets/RacVuTru-C25c2-wo.js","assets/RedMoon-C26yMk7V.js","assets/RedMoonPanel-B1goAWH7.js","assets/Reef-DWsmrQzh.js","assets/ReefUI-CqoooEw1.js","assets/RobotBay-CUAgghcx.js","assets/RobotPanel-9AsMhmCW.js","assets/RoundedBoxGeometry-28wBWCme.js","assets/SanHo-D0c1JL8k.js","assets/SeaCoast-TKMEza9d.js","assets/SetSam-Cjhziytp.js","assets/SgrA-CkZ5Ny4k.js","assets/SkyDome-BZAewoih.js","assets/SkyUI-vRKhu_1d.js","assets/SolarZenith-CDdzVXlh.js","assets/SongThan--gBLgqYB.js","assets/SpaceMusic-DqViIru6.js","assets/StarLab-Dr9OwBM-.js","assets/StarPanel-BDsl5bJ6.js","assets/StarSphere-DHC6jTSy.js","assets/StarSurface-D4IlrPYq.js","assets/StartNotice-BDxDhSgl.js","assets/StructureLab-BGYLJin0.js","assets/StructurePanel-USE_IT5W.js","assets/SunFormula-C7DeI5Zt.js","assets/SunriseFx-Ema5WEBx.js","assets/SurfSound-xPELn1_3.js","assets/TenLua-DEArNVNc.js","assets/ThauKinh-Cyk7sVbf.js","assets/ThuocDo-D8I9ekdm.js","assets/TidalLab-DTmUngHX.js","assets/TideShow-Cw7lC9Yz.js","assets/ToiHoa-ir7Gwk1A.js","assets/TrangMoc-mz-2rJ5_.js","assets/TuTruong-Czg27RbZ.js","assets/TuoiDa-BFJmmi3b.js","assets/VeKhiQuyen-BREybE4S.js","assets/VeTinh-Ol7wlmEm.js","assets/VnProvinces-BLJqHDzQ.js","assets/VuTruNo-deLXxFmV.js","assets/WaterSound-rlBgaQ5V.js","assets/WavesPanel-xsT1DYf1.js","assets/WeatherLayer-CywNTIQd.js","assets/WeatherUI-DeJQxGac.js","assets/ZenView-Bre3jV1P.js","assets/ZenithPanel-D49JD6w3.js","assets/amlich-b1Fumf7v.js","assets/astro--tPh60Oy.js","assets/atmosphere-Bze8kElS.js","assets/beasts-BpQv37a-.js","assets/bench-Bx77hrZY.css","assets/bigbang-Dx7v_X82.js","assets/bodies-DRhVsKrX.js","assets/chunks-D9KyNNbz.js","assets/coast-DIIZh9ll.js","assets/common-D-UEzRo8.js","assets/cosmosInfo-B7aFDrOR.js","assets/countries-BRoqerX0.js","assets/curriculum-CzTxZHZC.js","assets/designs-DK2wpc_v.js","assets/earthHistory-D1EgpEEL.js","assets/eclipse-DzY-TfHD.js","assets/eclipses-DKF3xPYj.js","assets/eclipsesVN-CNrCpNQv.js","assets/enceladus-HtAtLold.js","assets/europa-Dg3nxcdQ.js","assets/exoBundle-BBVb3o1M.js","assets/features-B9K-vQ8H.js","assets/genesis-1vGUBDX0.js","assets/himalaya-Bjlais65.js","assets/hooks-BcXy-M3m.js","assets/index-C5wQ_6se.css","assets/index-uXGQtYv7.js","assets/kit-B5APjB0x.js","assets/kit-XU4wLYpB.js","assets/labSheet-CpaVVfzT.js","assets/labs-B96rNdQK.js","assets/names-D8k8kHeu.js","assets/nebulae-Bvjh6H2J.js","assets/noise3D-C6KhfUno.js","assets/oceanData-CutsYgz5.js","assets/pelagic-l6SnY3bn.js","assets/phases-DKr7k7-t.js","assets/planetSecrets-qf-lLdYR.js","assets/postcards-BQJJKD1W.js","assets/preload-helper-CRzLMJPS.js","assets/questions-B2WXrLYO.js","assets/questionsNear-XGgenciB.js","assets/quizBank-u17hou5p.js","assets/redmoon-DJX3lr-b.js","assets/robotFound-DKiU5oie.js","assets/robotParts-L0OvT9NC.js","assets/roomAsk-gIUqophA.js","assets/sea-Fsabl01K.js","assets/space-DQrGoV8w.js","assets/starColor-2NF2BIEE.js","assets/starTimeline-CwRqJuek.js","assets/stars-BdA6GiCd.js","assets/sunpos-CkExaUAA.js","assets/three.core-DEqBeNVe.js","assets/tideDemos-DjeHCHtJ.js","assets/tidePorts-CvCFwJtz.js","assets/transit-SQWWOHoH.js","assets/waves-BYJsSz2H.js","assets/yard--luRCy9S.js","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest","textures/badge_ask-bronze.webp","textures/badge_ask-gold.webp","textures/badge_ask-silver.webp","textures/badge_bench-bronze.webp","textures/badge_bench-gold.webp","textures/badge_bench-silver.webp","textures/badge_body-bronze.webp","textures/badge_body-gold.webp","textures/badge_body-silver.webp","textures/badge_collide-bronze.webp","textures/badge_collide-gold.webp","textures/badge_collide-silver.webp","textures/badge_exo-bronze.webp","textures/badge_exo-gold.webp","textures/badge_exo-silver.webp","textures/badge_forge-bronze.webp","textures/badge_forge-gold.webp","textures/badge_forge-silver.webp","textures/badge_geo-bronze.webp","textures/badge_geo-gold.webp","textures/badge_geo-silver.webp","textures/badge_guess-bronze.webp","textures/badge_guess-gold.webp","textures/badge_guess-silver.webp","textures/badge_hypo-bronze.webp","textures/badge_hypo-gold.webp","textures/badge_hypo-silver.webp","textures/badge_level-bronze.webp","textures/badge_level-gold.webp","textures/badge_level-silver.webp","textures/badge_mode-bronze.webp","textures/badge_mode-gold.webp","textures/badge_mode-silver.webp","textures/badge_ocean-bronze.webp","textures/badge_ocean-gold.webp","textures/badge_ocean-silver.webp","textures/badge_p-earth.webp","textures/badge_p-jupiter.webp","textures/badge_p-mars.webp","textures/badge_p-mercury.webp","textures/badge_p-moon.webp","textures/badge_p-neptune.webp","textures/badge_p-pluto.webp","textures/badge_p-saturn.webp","textures/badge_p-sun.webp","textures/badge_p-uranus.webp","textures/badge_p-venus.webp","textures/badge_postcard-bronze.webp","textures/badge_postcard-gold.webp","textures/badge_postcard-silver.webp","textures/badge_quiz-bronze.webp","textures/badge_quiz-gold.webp","textures/badge_quiz-silver.webp","textures/badge_secret-bronze.webp","textures/badge_secret-gold.webp","textures/badge_secret-silver.webp","textures/badge_sp-gaiabh.webp","textures/badge_sp-gw.webp","textures/badge_sp-lab-bh.webp","textures/badge_sp-lab-ia.webp","textures/badge_sp-lab-kn.webp","textures/badge_sp-lab-pulsar.webp","textures/badge_sp-lab-ring.webp","textures/badge_sp-lab-save.webp","textures/badge_sp-lab-sn.webp","textures/badge_sp-lab-star.webp","textures/badge_sp-lab-sunlife.webp","textures/badge_sp-low.webp","textures/badge_sp-night.webp","textures/badge_sp-vn.webp","textures/badge_sp-zenith.webp","textures/badge_try-bronze.webp","textures/badge_try-gold.webp","textures/badge_try-silver.webp","textures/badge_wx-bronze.webp","textures/badge_wx-gold.webp","textures/badge_wx-silver.webp","textures/bgstars.bin","textures/borders.bin","textures/cmb_model.webp","textures/countries_id.webp","textures/earth_clouds_2k.webp","textures/earth_day.webp","textures/earth_day_2k.webp","textures/earth_night.webp","textures/earth_night_2k.webp","textures/earth_normal.webp","textures/earth_specular.webp","textures/flare0.webp","textures/flare3.webp","textures/jupitermap.webp","textures/lab_am-lich.webp","textures/lab_ao-anh.webp","textures/lab_ap-suat.webp","textures/lab_bao-xoay.webp","textures/lab_cau-vong.webp","textures/lab_dao-san-ho.webp","textures/lab_dem-toi.webp","textures/lab_den-pho.webp","textures/lab_dia-det.webp","textures/lab_do-day-bien.webp","textures/lab_do-trai-dat.webp","textures/lab_dong-dat.webp","textures/lab_dong-ho-nang.webp","textures/lab_dong-ho.webp","textures/lab_dong-rut.webp","textures/lab_doppler.webp","textures/lab_drake.webp","textures/lab_el-nino.webp","textures/lab_gian-thoi-gian.webp","textures/lab_gio-lao.webp","textures/lab_ho-tron.webp","textures/lab_kinh-to.webp","textures/lab_lagrange.webp","textures/lab_lai-xe.webp","textures/lab_mau-nuoc.webp","textures/lab_may-nang.webp","textures/lab_mua-sao-bang.webp","textures/lab_muon-da.webp","textures/lab_ngay-sao.webp","textures/lab_nha-kinh.webp","textures/lab_nom-am.webp","textures/lab_nuoc-lu.webp","textures/lab_nuoc-soi.webp","textures/lab_pin-mat-troi.webp","textures/lab_quan-tinh.webp","textures/lab_quang-pho.webp","textures/lab_rac-vu-tru.webp","textures/lab_san-ho.webp","textures/lab_set-sam.webp","textures/lab_song-than.webp","textures/lab_ten-lua.webp","textures/lab_thau-kinh.webp","textures/lab_thuoc-do.webp","textures/lab_toi-hoa.webp","textures/lab_trang-moc.webp","textures/lab_tu-truong.webp","textures/lab_tuoi-da.webp","textures/lab_ve-khi-quyen.webp","textures/lab_ve-tinh.webp","textures/lab_vu-tru-no.webp","textures/m_ariel.webp","textures/m_callisto.webp","textures/m_charon.webp","textures/m_deimos.webp","textures/m_dione.webp","textures/m_enceladus.webp","textures/m_europa.webp","textures/m_ganymede.webp","textures/m_iapetus.webp","textures/m_io.webp","textures/m_mimas.webp","textures/m_miranda.webp","textures/m_oberon.webp","textures/m_phobos.webp","textures/m_rhea.webp","textures/m_tethys.webp","textures/m_titan.webp","textures/m_titania.webp","textures/m_triton.webp","textures/m_umbriel.webp","textures/marsmap1k.webp","textures/mercurymap.webp","textures/milkyway_model.webp","textures/moon.webp","textures/neptune_ring.webp","textures/neptunemap.webp","textures/plutomap1k.webp","textures/saturn_ring.webp","textures/saturnmap.webp","textures/sky_nx.webp","textures/sky_ny.webp","textures/sky_nz.webp","textures/sky_px.webp","textures/sky_py.webp","textures/sky_pz.webp","textures/telestars.bin","textures/uranusmap.webp","textures/uranusringcolour.webp","textures/venusmap.webp","thumbs/ask.webp","thumbs/baydaybien.webp","thumbs/beca.webp","thumbs/bench.webp","thumbs/birth.webp","thumbs/cinema.webp","thumbs/class.webp","thumbs/collide.webp","thumbs/dongbien.webp","thumbs/earthhist.webp","thumbs/eclipse.webp","thumbs/elnino.webp","thumbs/enceladus.webp","thumbs/europa.webp","thumbs/exo.webp","thumbs/forge.webp","thumbs/gaia.webp","thumbs/genesis.webp","thumbs/gravity.webp","thumbs/growth.webp","thumbs/guess.webp","thumbs/himalaya.webp","thumbs/hypo.webp","thumbs/land.webp","thumbs/laniakea.webp","thumbs/mariana.webp","thumbs/merger.webp","thumbs/moontorn.webp","thumbs/nebula.webp","thumbs/news.webp","thumbs/noon.webp","thumbs/ocean.webp","thumbs/pelagic.webp","thumbs/phases.webp","thumbs/phen.webp","thumbs/photos.webp","thumbs/polglobe.webp","thumbs/postcard.webp","thumbs/quiz.webp","thumbs/redmoon.webp","thumbs/robot.webp","thumbs/scope.webp","thumbs/secret.webp","thumbs/sky.webp","thumbs/stars.webp","thumbs/suutap.webp","thumbs/tour.webp","thumbs/waves.webp","thumbs/weather.webp","thumbs/web.webp","thumbs/zenith.webp"];
const EXTRA = [["asteroids/67p.bin.gz",324224],["asteroids/67p.webp",16482],["asteroids/NGUON.md",4203],["asteroids/arrokoth.bin.gz",95190],["asteroids/arrokoth.webp",8462],["asteroids/bennu.bin.gz",249915],["asteroids/bennu.webp",263400],["asteroids/ceres.webp",677886],["asteroids/ceres_n.webp",609690],["asteroids/data.json",3116],["asteroids/didymos.bin.gz",162785],["asteroids/didymos.webp",5676],["asteroids/dimorphos.bin.gz",133370],["asteroids/dimorphos.webp",6684],["asteroids/eros.bin.gz",243901],["asteroids/eros.webp",108986],["asteroids/halley.bin.gz",48910],["asteroids/ida.bin.gz",204535],["asteroids/ida.webp",13296],["asteroids/itokawa.bin.gz",244318],["asteroids/itokawa.webp",142378],["asteroids/kleopatra.bin.gz",28461],["asteroids/psyche.bin.gz",23493],["asteroids/ryugu.bin.gz",262627],["asteroids/ryugu.webp",12932],["asteroids/vesta.bin.gz",598639],["asteroids/vesta.webp",89836],["gaia/cepheids.bin",2080],["gaia/cepheids.json",572],["gaia/manifest.json",1028],["gaia/near.bin",2479936],["gaia/near.json",447],["gaia/ob.bin",339232],["gaia/ob.json",446],["gaia/sky_equ.webp",178164],["gaia/sky_gal.webp",164226],["galaxies/deep.bin",920286],["galaxies/flow.bin",1558207],["galaxies/flow.json",154],["galaxies/manifest.json",333],["galaxies/near.bin",695728],["himalaya/far-h.webp",1381318],["himalaya/manifest.json",717],["himalaya/mid-h.webp",1614476],["himalaya/near-c.webp",1780642],["himalaya/near-c2.webp",613390],["himalaya/near-h.webp",1121816],["nebulae/art-cats-eye.webp",24968],["nebulae/art-eagle.webp",28030],["nebulae/art-ring.webp",14048],["nebulae/art-veil.webp",48714],["nebulae/carina.webp",215554],["nebulae/carina_nho.webp",30908],["nebulae/crab.webp",483882],["nebulae/crab_nho.webp",67590],["nebulae/helix.webp",264528],["nebulae/helix_nho.webp",34052],["nebulae/horsehead.webp",33212],["nebulae/horsehead_nho.webp",15162],["nebulae/lagoon.webp",123362],["nebulae/lagoon_nho.webp",16830],["nebulae/manifest.json",3937],["nebulae/orion.webp",34610],["nebulae/orion_nho.webp",9832],["nebulae/pleiades.webp",357886],["nebulae/pleiades_nho.webp",36396],["nebulae/rosette.webp",47234],["nebulae/rosette_nho.webp",30304],["nebulae/southern-ring.webp",107032],["nebulae/southern-ring_nho.webp",16904],["nebulae/tarantula.webp",139354],["nebulae/tarantula_nho.webp",41606],["ocean/bien-dong-e.webp",792450],["ocean/bien-dong-r.webp",1157906],["ocean/caribe-e.webp",733454],["ocean/caribe-r.webp",948390],["ocean/dai-tay-duong-e.webp",790508],["ocean/dai-tay-duong-r.webp",909462],["ocean/dong-1.webp",763624],["ocean/dong-7.webp",766382],["ocean/elev.webp",2281400],["ocean/hawaii-e.webp",577718],["ocean/hawaii-r.webp",706182],["ocean/java-e.webp",733998],["ocean/java-r.webp",845168],["ocean/kuril-e.webp",742952],["ocean/kuril-r.webp",1034604],["ocean/manifest.json",1014],["ocean/mariana-e.webp",792904],["ocean/mariana-r.webp",897378],["ocean/nam-my-e.webp",749732],["ocean/nam-my-r.webp",1186846],["ocean/philippines-e.webp",879806],["ocean/philippines-r.webp",1064542],["ocean/relief.webp",3131790],["ocean/tonga-e.webp",758336],["ocean/tonga-r.webp",791730],["photos/manifest.json",3717],["photos/roman/abell-3128.webp",953908],["photos/roman/abell-3128_nho.webp",31424],["photos/roman/carina.webp",1276948],["photos/roman/carina_nho.webp",50338],["photos/roman/fornax-a.webp",1071124],["photos/roman/fornax-a_nho.webp",22086],["photos/roman/lmc.webp",2212532],["photos/roman/lmc_nho.webp",46144],["photos/roman/milky-way-core.webp",3831976],["photos/roman/milky-way-core_nho.webp",66820],["photos/roman/orion.webp",671144],["photos/roman/orion_nho.webp",29684],["planets/NGUON.md",4154],["planets/ariel_2k.webp",88686],["planets/callisto_2k.webp",248858],["planets/charon_2k.webp",95202],["planets/charon_n.webp",151074],["planets/deimos_2k.webp",28062],["planets/deimos_h.webp",1818],["planets/dione_2k.webp",265284],["planets/enceladus_2k.webp",255878],["planets/europa_2k.webp",180674],["planets/ganymede_2k.webp",135530],["planets/iapetus_2k.webp",201990],["planets/io_2k.webp",109036],["planets/jupiter_4k.webp",401638],["planets/mars_4k.webp",309460],["planets/mars_n.webp",98542],["planets/mars_n4.webp",350128],["planets/mercury_4k.webp",757194],["planets/mercury_n.webp",198610],["planets/mercury_n4.webp",593748],["planets/mimas_2k.webp",148330],["planets/miranda_2k.webp",63054],["planets/moon_4k.webp",449280],["planets/moon_n.webp",583978],["planets/moon_n4.webp",1742014],["planets/oberon_2k.webp",77502],["planets/phobos_2k.webp",136982],["planets/phobos_h.webp",2024],["planets/pluto_4k.webp",428614],["planets/pluto_n.webp",262132],["planets/rhea_2k.webp",312728],["planets/saturn_4k.webp",83432],["planets/tethys_2k.webp",274710],["planets/titania_2k.webp",110626],["planets/triton_2k.webp",106662],["planets/umbriel_2k.webp",72192],["planets/venus_cam.webp",397986],["planets/venus_cam_4k.webp",1231632],["postcards/alien-nho.webp",2878],["postcards/alien.webp",58760],["postcards/andromeda-nho.webp",568],["postcards/andromeda.webp",30788],["postcards/antennae-nho.webp",3602],["postcards/antennae.webp",162838],["postcards/dawn-nho.webp",3662],["postcards/dawn.webp",48956],["postcards/europa-nho.webp",2878],["postcards/europa.webp",74708],["postcards/everest-nho.webp",5736],["postcards/everest.webp",105972],["postcards/hat-nho.webp",556],["postcards/hat.webp",36106],["postcards/jupiter-nho.webp",970],["postcards/jupiter.webp",22710],["postcards/mars-nho.webp",930],["postcards/mars.webp",26290],["postcards/milkyway-nho.webp",1688],["postcards/milkyway.webp",58646],["postcards/moon-nho.webp",1130],["postcards/moon.webp",32054],["postcards/neptune-nho.webp",758],["postcards/neptune.webp",17852],["postcards/reef-nho.webp",6716],["postcards/reef.webp",223852],["postcards/saturn-nho.webp",1546],["postcards/saturn.webp",26798],["postcards/sky-nho.webp",894],["postcards/sky.webp",31284],["postcards/sun-nho.webp",1692],["postcards/sun.webp",46020],["postcards/sunrise-nho.webp",2902],["postcards/sunrise.webp",105216],["postcards/vietnam-nho.webp",9566],["postcards/vietnam.webp",210446],["postcards/whale-nho.webp",980],["postcards/whale.webp",21020],["reef/sand.webp",256896],["reef/sand_n.webp",350622],["textures/earth_clouds.webp",1008670],["textures/earth_day_8k.webp",3602300],["textures/earth_vn.webp",1598478],["textures/paleodem_atlas.webp",1767742]];
const CORE_CACHE = 'dtv-core-' + VERSION;
const DATA_CACHE = 'dtv-data';
const FONT_CACHE = 'dtv-fonts';
const MAP_CACHE = 'dtv-map'; // ô ảnh vệ tinh, ô độ cao từ máy chủ ngoài: xem lại chỗ cũ thì hiện ngay
const MAP_MAX = 900; // ~35 MB
const MAP_HOSTS = /^https:\/\/(tiles\.maps\.eox\.at\/wmts\/|s3\.amazonaws\.com\/elevation-tiles-prod\/)/;
const TILE_MAX = 600; // ô bản đồ địa hình giữ tối đa chừng này, cũ nhất bị bỏ trước
const BASE = new URL('./', self.location).href;
const DATA_DIRS = ['textures/', 'photos/', 'gaia/', 'nebulae/', 'planets/', 'asteroids/', 'galaxies/', 'structure/', 'ocean/', 'enso/', 'reef/', 'himalaya/', 'audio/', 'giong/', 'postcards/', 'robot/', 'tiles/', 'icons/'];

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
      .then(() => self.clients.claim())
      .then(dropStale),
  );
});

/** Bỏ bản lưu cũ của tệp dữ liệu nay đã đổi nội dung, và tệp nay thuộc phần lõi (bản cũ ở đây sẽ che bản mới). */
async function dropStale() {
  try {
    const c = await caches.open(DATA_CACHE), size = new Map(EXTRA), core = new Set(CORE);
    for (const r of await c.keys()) {
      const rel = decodeURI(r.url.slice(BASE.length)).split('?')[0];
      if (core.has(rel)) await c.delete(r);
      else if (size.has(rel)) {
        const hit = await c.match(r, { ignoreVary: true });
        if (hit && (await hit.blob()).size !== size.get(rel)) await c.delete(r);
      }
    }
  } catch (e) {
    console.warn('dọn dữ liệu cũ', e);
  }
}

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
  const dataDir = DATA_DIRS.some((d) => rel.startsWith(d));
  if (dataDir && (rel.endsWith('.json') || rel.startsWith('enso/'))) {
    event.respondWith(networkFirst(req, DATA_CACHE));
    return;
  }
  event.respondWith(cacheFirst(req, dataDir ? DATA_CACHE : null, rel.startsWith('tiles/') ? () => trimTiles() : null));
});
