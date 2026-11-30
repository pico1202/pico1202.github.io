// 天公仔囝樂團 改版預覽：共用資料與版型
// 資料來源：原官網 angel-6.com.tw（2026-11-30 擷取）、YouTube 頻道影片標題
var G = 'https://lh7-us.googleusercontent.com/sitesv-images-rt/';
var IMG = {
  home5: G + 'APXyLQclZONpa0XYG_Wp8GTRGI9xunQHk55pidrgzwfxzvq1YHCqVULHLVnwQkNjIvEZ8iazdLLnBjHTEktKVUzPpO0Ydz36FRyAOpfSGgbU6ZRiPK9xMBY2SKzR79Xo5fzAd8CGeBL0Ztr9FEymDVXoa0MTDZfOM2m0ZBY_DLQXed4mLoFrL1XYBSwmYFFjFy_8wRSQDYqzZzGb1CcaYdtFj7eJZf52pJ-_24871iiQnPE=w1280',
  home6: G + 'APXyLQf5gsg0YMgo75OLhpOKpFsbGh0yfAufaQGp-Qrx3uaiVMZUSYuEyJ2twyr8wTZCX1mU0fgrX3rNlV7dFEA3XFxTvpjeHhTzTROJibVYzXNaGovlJQCh85vteJ3S-Ma6bpH_b9SzWRjxxm2179KIzuvIfhpGttcFdBaB4xKzXixyvkeYM_5-4KaX744Kx-LHZaCFWvXgWMm4wt3DkS4OMM6FaTHlbACTI3_wfnbSS0s=w1280',
  home7: G + 'APXyLQdrLyyTHRd3wwhk6RVaq2QjQ5oDgFR-9QMQI61zkUlOZIUhumdjAVJ4YiLy7Ohds_fx05SHLCcnoIsanOozvPYHqVl4I45YsVEhdTY_Lh8YKKtuqttUwT28EAgdeV21J75TEC5N3W_CcPA6ls5QUef_59kFnJSm-1Q6J9rHANouzo1QTFci7rFehGQXY5M4_DDnHjL0JRbbTmgoVfcRlIcKYJG4XRib0bDQNphF=w1280',
  home8: G + 'APXyLQcDWyz44kP9d5tuv2UBYA1NwcuDSkWaHQArDqvwPEWTJqQ-YS7afu5tkXf7LaHCq9ivimt21zKrhVV0uOeaSAbqn694U_a6Rx8n6n3mt4XPJtBDmzeAukv_jPbuZo3PQYuqIz5UornsOuORrba2KZQjKH0dCF7-pwza2hSeCiAZTe7n9WwIez972rYON-M4tVVfvMc2Z-LWdWJIZdRrodutMj5phh_OedfND2pi3_8=w1280',
  intro0: G + 'APXyLQdcq6v16CTcgS5vvXOPwujN_SUYhVhkuQce9FoXU5wzruOmEd0fj1lRXU7Tjgjnc-apH2qwpfYGT4ZrhyC_7jMUcNery3G8fpTTpsUsH8e_T_q6dICWBV5bHHipSJbU0SK2FUoHmzMKrYlTemZTkzwWiCLhM05l4L9GYrHnNN1btlKOvhQoPlvmoYXahZuzhrWskVN0HXiVgwfi2bgRD2b6UNd0CFjCkMyK7psK_7I=w1280',
  intro1: G + 'APXyLQcmPENwl_rYGDFi-gXPwfjfNiAflsz3-zx7sJhDqdO-sYU5obU6o12tpqOnwjdAcyLpQoBSfrSkKBazqZxMRvpA7LMpFzu1L1DHTpsDIKCUO_matCGJtxmrsgOT5E41kKac5jbwxjAQckn5bY6OwZTQvMo0n_h0-IGw0HRvES7pNeUmrhdPkzA0VWx4WM1Mo0fNFtkIKbDFFF8-nU9xVnlk4kkDLXlZIefaJdGCFFY=w1280',
  leader: G + 'APXyLQf0Z-beCtPTnRQVykHxPKWBptw7MVBiAwkek3F1bGc230UQDyCgtAm1dmTiRnOhpnMO2c38K6InggARe8SmxmxRHXGv0iM-xHX8OC_j5JQ-u8Jtc3PgPaiw-LLECnP0XjqOnywjDrZxzqGGKyLdg2mxmzYnB3yNyQ5eFdbiECCVl-bGfgCSt_xSJj7EMeM2pY33b3ZdNLBrwxvOGafXD0tk7-2nv1w0ygwmAfLmRWc=w1280',
  t0: G + 'APXyLQfdceHwaRcRC2pIN8o3wnCh-2oRimjo9f4G8Khg9mSoQLpbt-Cn1f47vLGZsn07kgzTYNV0MZWJ2CocPKXPKlU0Mj74Y-dckxC1JFpwLodfdQwy60MJxngG_ZqquNYwJN0Im9mqlqbahXqBwhjib1BAJbqKCGgHBH8O9ECU63xqFAG36oHADDjBsnV9rY5zBfFP-v_ObtNaFDg_88hzz3Jl8QfmHdS2xsLaWUCajYs=w1280',
  t1: G + 'APXyLQc7I_LAogHOCurOKR_1LhlTdPwPWX2anQJQU9hLcDj302efWtvJVKZ8kdpuOK4-cmGXVO5wTPWB5vSe-xyQHq6xvVV0G_THhJalMc50lomfSCrSESgGbX12-647otEEqlLPwdbEWlu3AnCsF9AzU17svWupVxbftftmkJsCmYj_TCYnxm1on7LDFlfSNHgZqIJ2u9rNatLQBWsjZTu45g97t9H-l6A38tPJ_5uG=w1280',
  t2: G + 'APXyLQdXOVGqLEWLRW8y68Vxapu1X0b8Ti5Depo2ga-vs9tOLHhBUBM6x5DbqrTNikDjHE_3hiYKE1dM9fLMEBDrCZjJK0BNrjsHL8WKRRkWCzOQ-xosptWVoyEu1W6N9CoYcPlkNS2vMm0oPRWA80INdcmHz2GJ8Hdh5T4czt_JW32gCsoGrWCWmKwev7EVHdhs_nPVqomz_fSV_nUwDWf20IpBHcLXjdBQATUYu0HIkUk=w1280',
  t3: G + 'APXyLQcnf82MsMUw3nCaJ5oyeKxPDn4jTaPYRPx0ni7kkrekLQaujId08lc8Op85k4blJMIRLdwEr-w0qYjMzajhfVRcwWMbRc7wX2zGPQFBrZn4If01v-W3ZfS-874xr20_U17zAdCmqc2jRxzGON_8WxyBMZq4fyTG0f9WNjo-uBzeqQtF6Mjf0OiBvRc_4ObJOqee47fwGfB8EC7OrzvtTO7t7uA2Rzx-dnK-2UAf=w1280',
  m0: G + 'APXyLQcFYuBrcjxHUlZ7O8WH4BhudxHZBQeD1CPdOG0MDqlYgrIXEkS9xleMIfg3-d4e_tXI5-ipo4E46bi6dKG3WcqeUVdOno7oQULCAivJxvYLEYK8AayjIckpVzR1IswXcz7N7TGhMlrbzRhxZlEk2I2cIkYGT2aAT5uhM4qYXWRlywUcoV6r3Wp_Yk6Cnbcd1yKVmxrt1ZsTtIMUJpyCKFoYSO5GiC139aAB4DDA=w1280',
  m1: G + 'APXyLQfnYdDxNlhABvWbXKGrj2PpKRHP3mvPwEs9J2nITjIr62HT8HztZIk0NJwfUuPNyKACxstF7xi6wpqMuFKEtdK9vGYXfGvWN5salt8zDJdKtWL8wum_u2yKyV6P7-DNb4ExRARU71V36AHsc2iS1hElAk8zdZ8ZlimYDVSVyEbpkP2XZ6wajh6SWuQ6w4ficcLkIdQdjJ3R9hrl8A4PBjygo0SOaHWxlgVjVyeXIg4=w1280',
  m2: G + 'APXyLQc-mwwynNYE86b7b4rcPmObdQJdz2Cw0LOYFx9fC2HOa3OKdhpQFWDeT9oVTujHibXW4dzAM1gVq7ZIlVwroQm-D0DW88l7ia_1LLMXSV6_2syFPR7NqScPJOBHop0-Pv9-TtiugdxIt7WFy6iqHFjkNLiZWfFj8ITeSALJMpKppstrdIx_cTp-bJYU2Uwr8DAeuA0bC2_Ok7JVBWc0SwRHqa4Lk9VSulaNn1eJjoo=w1280',
  m3: G + 'APXyLQdSnI_knuHLMGAdp2bCaKnwVShjOb4RM_rVROtdxLFLId5ZE8cQjNs8EFmEG4GhInJdSYTZMNjRUfoHfljBlStfrkxZrDHSeD3eA38EtIcPMV9_mZ4Q-6ac-kyqeCULArGTvV02Moinu1t-mgiOpn2BMozyA_bSrt4Yd1pWM_bKAPgX_9xgcVa8MaOWYZtR6yHjkHFGFyGBDzRYO1_IapIpGPtN_WK14ype9Tdwphc=w1280',
  m4: G + 'APXyLQeHq4h92F2bdrmhOBNJu3Svp4oojDJ2oZjwLz4e-8QKU8v0BnQjxOelfi3k6XCmLq6CzvgaMlsOUrPmI-XGIsYKSx3uadIXFk7jVPgUUdWChhRFShQW441Q6FdpVjVM_HBOhcXKR0UMagL-2vTgzu2QdsmnXLFmmCnTaHQzinx6G172Sj0hH7FuZWBfN96GQqnSVV_qS9_Xr1E86EawYEzY1uKIqwGiBVNsTOP0=w1280',
  m5: G + 'APXyLQdOA1PPuPwknnH0ji0fM8W9w_8lutfTL2XS51ElskEkcr8cW6j2g5zKrD0as0yLHPjiAqJT0Lg0WXmZjbVIuJJxEvSvKjLViHh4nvc3EurNzmoLiocPOaGcu7lrIUTfDJjSNZHsFFLGv3J87nb7NzeKFUfMqP6TbjiMlVPg7lsCfMzBxQILhDCLusvJvT-TC7tWW7Nw4QBtEd-lgmoR_SU_TgXm-ekAaMSeo4n6=w1280',
  y1a: G + 'APXyLQcR3UUYgqcZe22ClMploZyVZuj-GDeiMI0GAHSH6hU4EVtJxJ8opA2EFFAw2X1d5pB3374IecKsW7xmgWs8o2JUo8lDt5ANpIAL8gGvVeWILf4wgMEui0nvNSNiN2P58UlP365o2s2b_HG55bGHdpA2eakIrp9BQvZJ2xB8IWlH8tSb258NLkZxEtxiSlYuMGR6JWMDgal_KyubESVwya4Rag4VPhQ8BAJu4tH2Wt4=w1280',
  y1b: G + 'APXyLQdgUeEZlpVEzaZWrCuMu1tBPDGHcWOX5DsOlB0YTX1ZS06vYoQCDK6QCavdmhsY2r5NrIevJt4QLKCIg8OCpvoRrt-ZiJRYJ6j44wjn3N0pxVBCr7dRVB0it0jlguIu_50YEkiYOnD029SvkxXV9X3OX75AVq6RGxDZ-oTQWMFJ9mMAQFzR6S94kmiKJlS6p1IDqpA06c8KakTn1FM1uPMqwZL2pZUsKbYqNG-XMB8=w1280',
  y1c: G + 'APXyLQcyEhn9S58DQrwyhqht7Ou7IvBHIOopMk78iEtn6RfjGTV6GnZ2Qn3UQ50sBnq_JQssckh7APuBUgu_ndqcNH2354Pk1KOMg1nP-l2iqTooJbuoSwKeB6ogBS_hRJPQt6CUOZfjEfB4R3NcUjmcVdr5RjckKBG_CTWcPnt9bpgUt2XnMw5iNVEEKBmUBp-g8IipYzuTSR6ABly8zKgYc_NUa8EwtyxqH2UMIugjJWY=w1280',
  y2a: G + 'APXyLQdt2vtFEE3PAtyRrGVDtfy-Q_Rg29fwzNVhfhwI13GeXFEBduGFbCnkuuceWZ24m85AhZb59G_BdokUU6xnHFqfpyUboazhxeS8IrXoT2Y9b6uu_oMuCujr48jxbhDrdkDzhRNyZf6vMPTj3mxxfoeJJSL4WGFkfFC8qhfrXMkRutDgVV31nhvA4TuWwzWYUFximRmY3fG4s0kxLWE0LemRvNdFMLnNfCtbSbcppNc=w1280',
  y2b: G + 'APXyLQeb3Qjg2WbFAjEF7GUtG_nRrkBfZCyVPr88CVtkRiHiurkfdKi798_3d5TG1i8kbY3xYxpm-bob3XNuvEbdKIkkaDHTqOpvsehfliG3iEO9UWKAiERdu12rhGEqh5nlUOsI4ZKMrxycjbFe1PTrR6ayri9YnIpSqsqlgMF8aejrjIiZBUXA28ALEUFMUFM8jhVOEIjFhGT2X_Z2-m0PQue6zme9H9cdUcAW0I4J8SA=w1280',
  y2c: G + 'APXyLQftT9uKLspGft-lgXWWlxpq6I2FzppEsOUazbLL7q-TDPDRa86rKyYq9x98yrDTo8NZhdPOo0zkQgp4lQxOq_CbF_CYlwcU1FS4zgWQuz5UL8svvffCYAwcRAZ1lj_NdMwy6Q9mkhyEgoWTJHCxBQLZzeGLOTPWaOsXZ1HzV3qThXrHdoXYj7igFKbZQI8l0loTATmeMtHZvDAw5BJHwk2WbbQn4CFT-nbCx3ck=w1280',
  y2d: G + 'APXyLQewSefj_SJY_-2XaWgn29X-t5iju02EjvWJYAGZ_QYS650AvfE-qmOXRVse-g0FaaidDT_OVZZHlcJHezLN4lI2Dq5cF9UWudfP9_vK5cGvydoml0OkLm4mi__bCiLG3o_4Wfw7NOLxGchk9Rr72qx7Gr6yWWC8YrsgYmGjZsdMiRCm7r5DYYWeDkFAAwmQPgX5xoJhwdzeQLFJbVjoKAA_ijyFzaka4-634GoUxHg=w1280',
  y2e: G + 'APXyLQddoOm_gdomWYeCA0DQy37Mg6u4keldZsc0Hc1q655dsiN0Zjykx1kyNYo-N2oIlX6_S-jCsyvlAgmFXMCXjoQeeV6GLu0-GCEiw00UMpi9Teb_vI79sZre_qZNEuviZfQug2I0cTTghFlFEpcLl0ORNEOeouh1FQHGFAax4krlGN_m1YGJJdj-7xO54NqpywRd7n3K5mbDBtGTTrJkcv24lJUTMeRtsGQyvhFi=w1280',
  y2f: G + 'APXyLQes5jtzqZwXkKY-taBcNSzfrd3B31ydIfvSUkC-RHlF1-_JNEGj-igCNiGK8Iv7GPs6O_1ZuodePhI4fCOhgmsrKhHCaSbgbapI8Ym5z_7P6exvMAygFKAJgAMvf-kSFivEMsS5TuQBzaYwKWLkSkTLt4z8VJ5RBcBRpUpsaHhooIs3BJA7CfmfsCaJvoJ_QZLjstiWkx83WmwCbKnn99_Syu_fEtufEw5BQAbZ1W0=w1280',
  y2g: G + 'APXyLQdqRijGKB1xuwlz7dd0FqgfnVPVQ5ntE0Qj4X5kS9GZoJG1YMMui7sFoQgxAC3NDmSBWAJccG-W7DGyzkPDr9BZuSMr0PCU7OsMvBC4vdgG51EHJMfeZ9XczH7voYw_FKK3UfhZUZtd3es55FkZMVv5ubigJk3lLUj1dPoHlp6H78-RVrMchfaweGX1XLb-WQuseI3TB0NGNkqvfopX2pw_OmjSt-uxovWHV9I3ajQ=w1280',
  y2h: G + 'APXyLQcVP83PWQ-syAjuFi3MzWmeXozfuqALWORVpR5pUH60vCKnOuxq7wDRKEvxlBsEUYMv2XPMuXrdXhzTkgM8s6UvAO7DJWg2Yxddg1-48TgfephL5nb4Z7Yarhxvx28Cbexhc2ATmQADhA3MqjPQ34erdrxAk_rfGYjO2pKPIKHKjGfD9NL79eGVZhZmyZzyHlcMOIDk7FGLKvlWfcLjp4xPnkC3byv-h_YSeR1d=w1280',
  y2i: G + 'APXyLQfqiBgcux0lOGgMypnVi6A3tvq_iiU9P5wVifvV8N7dnaHzaSeE83_2BeFm71obuG95DP4xHi1gp1bdNqaCInwNeU6KqHudIGRvV0-5siqRpbAk7ZpA71yVIvtJq1GDMYisclK96j8b0H2P_2mwYu0GHjIyzPAycT5CeOQylKxxY_x18nld-FPSKjyO5Ta3mY20YFumas4lZpw6FI8xhr36xPmIKkpFfQolhD6j=w1280',
  act0: G + 'APXyLQe5NoQsPWEkUNOh2owWhGlH9bekZ4mURN7DLQhj3Hq-G2ELjc7unXjA94G_DERoUVzz51QtXzkfATjtMSFJmDLhhH3wYejK8I57DdB1B4RsJwuVIjBcWCy9qBJOKgO_uFqZrjvLbbfnyGZuSTl1TxHtioSmZYa-SEaA-xvf8ARWS2LcHDJuJ_W6ifuYZDFfkaOKOAzWfTLAv0p4OuVqOZYmXOdGUis-fkIG0qAlRhM=w1280',
  act1: G + 'APXyLQcaRhTJSyKlODBH2VBU9Ehvx7aTNnR-WQC-1YVNlnNZlYMqTZShJM0eUWa1JSZ-cmvhfhx_2pX2hrEOdC7zCx0TRZILScsic7ShLec9GkILMh4iYsW77HVuQRJcs8U7oVnMTJreuPLnLF3CVQbuoUNTaMwUF9dgnQQU42ldpLR-qSHVhoIJJZW6nbtbAeyijojmi8RCWM23UxFlXMv2gFKIkFMVIjNhT-W_ZPxM=w1280',
  act2: G + 'APXyLQdDEPVct2N5etDEcLumi36-TFfmckFyq5_G01XbH6ZkX0L005cgEHbiCMo9EeY9OxwAVGZgte62KfPlvxkSonoRj0c2lcGJJ0wlfMhpG2zSKV3lc5HncUPATGW2S8tP67g50jge8P7byDtDdvSRcyjfrzwwDRrYDxwqPOt21b2Wfbegt2ZzyHoYrRT8vB6OxafZTTCgDHW9k_MFSAvtYdC4xVlb9Mzr0uGBpISH=w1280',
  act3: G + 'APXyLQeAdgLWBdVafEpJx53kE1dFvHKjH_LgU0DXnpOaATt87EGZGPBndi1jqpemnxSNlii6P8uk3sQsCV3yayHH_ZvaRYjZ3miHw8EsjPpcXJghBWGOrnrw0Y29fPuW1llbsFhPZk9nVui6Txf8tBG1BpaIopwuMfqkJjbZcg_qfPLth3IKid3hYCd8r1HK48-aYQvSxB22_4oXvrE3kNbn9-S8j1_iM-aMIjgdN3iQXTM=w1280',
  act4: G + 'APXyLQd6MGUESLaSgwTqyqQu-oms5mNUgE9_3g_uFOG0C1k2uLOAw2wh7gs78EmOT7fTvE9KVkHiWlJxubmG0Nl8bVLSg87yBoBuSFkxysQLqaMh-ltlYWin2p5rdTOv11snVCS0EvrX83wyXcPcdSY0klfyS7pkjCTrSVqoA4GoY2PsjPYUnvznBqmqht3dN0HAqIBU7KeX17Ucvmrht66l6LZh8KzNWc8wtbbqoCZ_=w1280',
  don0: G + 'APXyLQdvmfe-wVL7__Oy6_CyUyTK2DAscRfy56B-GuT-TfCrlIBfV3yAdgLJCD7wWjCT96zyOwuZlOEg-mBreTPFeMTemTFO3qj8-n8gDufy5C5bLdnYyGCl9QEUcZl8YX2fiMs04HSyGpEkDWzgKlBfmucXvgovjhW7MJSOylj4IUC0re8EItHEeBSrOKPrVxfivj6FWsSNgyi6FuRvTJqtNvI-J9sunfC2qe3plWsiReE=w1280'
};

var CERTS = [
  { name: '台北市文化局', group: '政府單位', img: G + 'APXyLQe_fMeCy52HdnAC1FDrDb41lac8pm52inaTQa9SbotX2K-RVPulcvgGK-BcU7Fo4fee1R4tsLh9mAO-QHmMxvRefjEb7Vkisw7_MWTcSXYUqw60rw8OvjJX-qB1U2ew0ke4xpSUejgvlKqlpZpGEtZZH74XESAQgTm-lCA9XgWHJgn0HYQEaau9sIdE0ERvmznZWSM4BEWaeuovJF7Hz3nq7UG6LXy5fBa2Wp1GxxA=w1280' },
  { name: '張榮發慈善基金會', group: '基金會', img: G + 'APXyLQcGvRHb-RpW5X6OpndAOM9hPplxGO7e454f4mDl-F8o4iPRTKhOWHDgwpWhxmTmEIMs1HTkuolOTvDzur69qJFQFq-tZrJlfxzNmr3cY-V6HsMWyXLMrj9d9a2jHhyXeZgIlT52nQJ_D9gJSXafhIin1UbauEIvKp1nsleMu7ZakjwJ1ZoCt6lqxV6yNtumHQLDKba-ecz_1rBd1zheCx_58fA6ZoiC62IjqQZNhv4=w1280' },
  { name: '台積電慈善基金會', group: '基金會', img: G + 'APXyLQepN7iIaQzHIBMUMrlQ5Rtkgp39-LiRVqURaJ-Gn1xj3vA8rvAyP9vPiN24RO8yeOTew6IHP8QSZ4hBwqg-dAN6-PUwuMUe18tILkTjfHS5MrexKoVa29yAaiNhNy37T_D9_YUSQ7_qntwkhB6rTKacPvDS4STM_coZcX63LP7iPi_wGepoV1oEdEC2xN1DFTnMYO3DcxgxRDVgSX7G5dRU-TBaQR_uGyrVxg=w1280' },
  { name: '技嘉科技', group: '企業', img: G + 'APXyLQdDgRqGLKDJxrQfDQAaoo9QwcPdMiXCT-lFn6WSqFDaKOQBiFYObd10H9evUgGKQ0fleaN4iGZZwHAiNgUMOjt_Ze6jg8Kh7Q1c0dQUeULGDdJtuwwrLme0aDDpDK_SuIfoYxZSFlXWv-XezTQznwKKKbQUvcATKGCiZ2NwOFCH6_Ym_79fz954aG1itcavCL4bi25RCDfsQtKfCUs0ns-FXkcBxUNmkY4HCWNBGf4=w1280' },
  { name: '中興工程顧問公司', group: '企業', img: G + 'APXyLQfpl20eaEXRF_a5TMhZsO7kVQfEvkzpshUJVynjAQQDB5S_sYdZx8_1lC-KMsBt3tEgSzitPJotgEJKuuBV58UW55GSr4WxwtMraIynYgk2KYX4OzI7b6CEZEu3Rd2HKoJzbnub2fhJe-DCm6X7bn4m10Jnam7rOhZUFZqJdC5pksr1nefjkvv07vXS1mnppItDjH8n5-mYVuAkbv91wrkhk7ljje-0-oJmPpftBtg=w1280' },
  { name: '美商應材', group: '企業', img: G + 'APXyLQeCrB7m-4reyxH5whFm-o4klN1ThBXs78-vGxrtb-dZmMOj6LDEFc4X-BLWIk5do6XjUR7afOPqa7CrlzA64WoRJlkCNOuSKYqqpKSof1udkG-zEy5-APFM9NLdislHED5yiqwrrw6mVq29grOKG9dlwmIJKOR5Rca8eYQo7Xel0wVT9t9X2fsxd5vq2nLH8Vm9-MEU7-EuCTXTc_3O2Lk0wmh4c4h4I4-INVjvVUo=w1280' },
  { name: 'Mega City 板橋大遠百', group: '百貨商場', img: G + 'APXyLQfov8g6AL7UCxQfiH4OysO2O0rHAFvJc_qYlkJxh5c33LRQF3oqDVGEHZLNzOWevd7BoUs77JDd_y_xi1Jt14kroV0l_l1CUfN_AqNOqc8Rti0Sz4A96RW2F9raO7_2jw43FubRLG41pdDgsXnk4w6LSQAcY819MDRDIGnyUJoWugrb4cWYLZerbAPt26g-djTUUGuueScF4NPSweCqJXk1xdbGkmh46E7U-_h8=w1280' },
  { name: '遠東 SOGO 百貨 中壢店', group: '百貨商場', img: G + 'APXyLQcDhAR-0nUVdYfcaOUNSNtp6MT5sOZz11tGYF1lPuO_1nJI7mIOOIcxXHMyOYqCtXRSbFEfavMCGhdK6doJVT_GcznpJCyi2xFOozNTxrO0ug5JOf6aQ2NmsQs_IhSgpEajnFKAr49GMHIE6YmLoKZ8rkDptrQ7vF6B5V9HoHXX09wDkDyEOgKxXGreLc3K2iabmB4fIM4ladR7kOuIClk-X4uYNH2eXQOs763l=w1280' },
  { name: '宏匯廣場 新莊店', group: '百貨商場', img: G + 'APXyLQeki284NK3NTY3mQOY50C-lzoyeUnkRemWBXuAq-vlxCuceAUlM4NCxsJmpCVDCCj2vsoUmG6eg1mleJMoBVIrdXuxofO_MUV0MkoWaFus_iebC5d76ZjEHjUQwN-PkkxvcQISt-5NJ7vuudNDbAvh1TA0_D7X6Q6xLOM1l5PPzCpSbuce6ZZ-TjD1SYMh9DAsZ-QTMsZmvVzNIkjhLL_IKeobPlndYMIZpbzvP=w1280' },
  { name: '鶯歌光點美學館', group: '藝文場域', img: G + 'APXyLQdWZ39pdDouNLIdU48HI3CO92UTarEdxdPUJKVmKRaFNsEP_g7ImC0mR3V4m2ZOZFkGK6zNKDRrwWILiP1q2k38E6VqhzQ4h0xKHbCxj1G8eOQprwcqip_gTNNkUUHE8NrC0tL3N7V7Qkf86ADU3zBPdUp4-FUcO3u86UrnGLwK11UgDHaygrdXbA4KFvGZWKWoh4zePzclparOFPnO4iU6PxaG6tfDiqnaxQ=w1280' },
  { name: '建國假日藝文特區攤商自治會', group: '藝文場域', img: G + 'APXyLQedyvQedlhrwK6DNj7HEhZFBqiBvS59Vccor1hjzsz1veep6Hc9skkGc9lBaaQ25h3633Ta8QSUWwTi704_OezKjlBP4rh0X6Pfg-Jqi86fF869OJNOFkqE9st-6AxVavUXbfHl2RIh9l8KKA2xxgpYuJML87TvyAzL9GYQq2wFjwAit1sO71R6BBTSS66eFAiGTZ9tvYwdO8KdoF_Fxms4XHoMkcuS9ZOM3BFql6k=w1280' }
];

var S = '街頭藝人', B = '邀約演出', P = '公益演出', M = '媒體專訪';
// [日期, 活動, 類別, YouTube 影片 ID（選填）]
// 來源：原官網表演經歷／公益足跡／邀約演出、Facebook 粉絲頁貼文、YouTube 頻道
var UPCOMING = [
  ['2026.12.05（六）14:00–18:30', 'A18 高鐵桃園捷運站', S],
  ['2026.12.06（日）14:00–18:30', '新莊宏匯廣場 1 樓', S],
  ['2026.12.19（六）11:30–17:00', '兒童燒燙傷關懷協會 闖關活動', B],
  ['2026.12.25（五）12:00–18:00', '鶯歌老街 光點藝術商場', S],
  ['2027.01.03（日）14:00–18:30', 'A18 高鐵桃園捷運站', S]
];
var SHOWS = [
  { year: '2026', note: '藝響天開-III', items: [
    ['2026.11.26', '愛兒群幼兒園 感恩節表演', B],
    ['2026.11.24', '張榮發慈善基金會「同星協力轉動愛」凱旋返航儀式', B],
    ['2026.11.22', '台灣力匯・貴妃昀盈團隊慶生會｜〈四月望雨〉組合曲首次登場', B, 'XBU8bRMHrRU'],
    ['2026.11.14', '桃園市國際身心障礙者日表揚活動', B],
    ['2026.10.16', '台北一甲扶輪社授證 18 周年晚會開場演出', B, 'ecCnBUyzOJI'],
    ['2026.10.15', '臺中市政府勞工局 身障績優機關暨模範表揚活動', B],
    ['2026.09.20', '龍潭區龍星里中秋聯歡晚會｜〈愛情限時批〉初登場', B, 'OL4KIP0Eh8I'],
    ['2026.09.19', '鶯歌光點美學館 戶外廣場', S],
    ['2026.08.21', '等路下午茶 開幕演出（X 11 國全球城市小姐）', B, 'dTRM6xS4ATc'],
    ['2026.08.07', '北市文山養老院長輩關懷義演（藝響天開-III）', P],
    ['2026.06.29', '台北市愛愛院長輩關懷義演（藝響天開-III）', P, 'mx6NR6u2K70'],
    ['2026.06.28', '桃園木吉他聯誼會《微光成炬 讓愛延續》為愛而唱公益音樂會', B, '4yu1S5otMJg'],
    ['2026.05.10', '遠東 SOGO 中壢店 母親節特別演出', S],
    ['2026.04.27', '南海康復之家長輩關懷義演（藝響天開-III）', P],
    ['2026.04.25', '鶯歌光點美學館', S],
    ['2026.04.23', '臺北特殊教育學校 院生關懷義演（藝響天開-III）', P],
    ['2026.04.15', '財團法人中興工程顧問社 56 週年社慶', B, 'sdeScqgEiYI'],
    ['2026.03.28', '三峽綠茶季（臺北大學三峽校區，3/28–29）', S],
    ['2026.03.01', '板橋大遠百', S],
    ['2026.02.27', '鶯歌光點美學館（228 連假）', S],
    ['2026.02.22', '中華民國兒童燒燙傷關懷協會 春節感恩餐會', B, 'UU2c0J1n28Q'],
    ['2026.02.08', '凱基人壽華山通訊處 感恩表揚榮譽宴', B],
    ['2026.02.05', '技嘉科技 供應商尾牙', B],
    ['2026.02.04', '華山基金會 x 台積電 F12A「愛老人愛團圓」暖心圍爐', B, '17DFWYodRlE'],
    ['2026.02.01', '板橋大遠百', S],
    ['2026.01.21', '南港老人服務中心 歲末公益演出（藝響天開-III）', P],
    ['2026.01.18', '板橋大遠百', S],
    ['2026.01.10', '板橋大遠百 新年首演', S]
  ] },
  { year: '2025', note: '藝響天開-II', items: [
    ['2025.12.20', '板橋正泰里關懷據點 歲末祝福演出', P],
    ['2025.12.02', '張榮發慈善基金會 星兒自行車環島 凱旋返航迎接演出（長榮桂冠酒店基隆）', B],
    ['2025.11.30', '《藝響天開-II》年度公益音樂會・台大外語中心劇場', P, 'P2GDuHKUXn4'],
    ['2025.11.26', '愛兒群愛森幼兒園 感恩節表演', B],
    ['2025.11.24', '桃園市 114 年國際身心障礙者日 快閃演出', B],
    ['2025.11.23', '新莊宏匯廣場', S],
    ['2025.11.19', '等路下午茶 音樂開場（Hi-Q × 中華民國乳癌病友協會）', B],
    ['2025.11.13', '桃園市會心 15 關懷協會 慈善餐會', B],
    ['2025.11.08', '板橋大遠百', S],
    ['2025.11.05', '教育廣播電台《教育行動家》訪談直播', M, 'Dyvbib0nEP0'],
    ['2025.11.01', '桃園市身心障礙者職業重建嘉年華', B, '7RCkyokxqGo'],
    ['2025.10.26', '桃園萬聖城 公彩嘉年華', B, '9NEGIa8UZdo'],
    ['2025.10.26', '板橋大遠百', S],
    ['2025.10.18', '台北地下街 12 號廣場', S],
    ['2025.10.12', '新莊宏匯廣場', S],
    ['2025.09.29', '新莊宏匯廣場，響應 0923 花蓮災害募款（樂行一善）', P],
    ['2025.09.07', '新莊宏匯廣場', S],
    ['2025.08.30', '等路下午茶 開場演出', B],
    ['2025.08.28', '新北市肯康三峽日間照顧中心 關懷義演', P, 'IQ89z-MN1ns'],
    ['2025.08.23', '新莊宏匯廣場', S],
    ['2025.08.16', '鶯歌光點美學館', S],
    ['2025.08.03', '台北地下街，打賞捐助丹娜絲風災（樂行一善）', P],
    ['2025.07.12', '鶯歌光點美學館', S],
    ['2025.07.11', '桃園寶平綜合長照機構 關懷義演（藝響天開-II）', P],
    ['2025.06.28', '盛夏市集・格萊天漾大飯店', B, 'AsmToaZjRFY'],
    ['2025.06.22', '國際獅子會 300B 2 區會長交接典禮', B, '242U2wOxB-Y'],
    ['2025.06.21', '板橋大遠百', S],
    ['2025.04.25', '北市佳樺康復之家 關懷義演（藝響天開-II）', P],
    ['2025.04.19', '板橋大遠百', S],
    ['2025.04.06', '鶯歌光點美學館', S],
    ['2025.03.19', '菁鑽聯盟 x 張榮發慈善基金會「愛的旅程 無限菁彩」啟動開幕', B],
    ['2025.03.09', '板橋大遠百', S],
    ['2025.03.08', '鶯歌光點美學館', S],
    ['2025.03.02', '遠東 SOGO 中壢店', S],
    ['2025.02.23', '中華民國兒童燒燙傷關懷協會 春節感恩餐會', B],
    ['2025.02.01', '鶯歌光點美學館 開春演出', S],
    ['2025.01.20', '技嘉科技 供應鏈尾牙開場', B],
    ['2025.01.18', '建國假日花市 春節特展', B],
    ['2025.01.10', '臺北市立陽明教養院 公益演出（藝響天開-II）', P],
    ['2025.01.07', '星願感恩餐會', B, 'LYHwdLBbGik'],
    ['2025.01.01', '圓山花博公園「2025 元旦健走」', B]
  ] },
  { year: '2024', note: '藝響天開-I・樂行一善', items: [
    ['2024.12.28', '遠東 SOGO 中壢店', S],
    ['2024.12.22', '鶯歌光點美學館', S],
    ['2024.12.14', '新莊宏匯廣場', S],
    ['2024.12.08', '板橋大遠百「2024 街頭達人 夢想聖誕」', S],
    ['2024.12.07', '台灣 EMBA 棒壘球協會年會', B],
    ['2024.12.01', '《藝響天開》首場公益音樂會・台大外語中心劇場', P],
    ['2024.11.24', '桃園市國際身心障礙者日表揚大會', B],
    ['2024.11.23', '板橋大遠百', S],
    ['2024.11.03', '樹林玄武堂 慈善義剪、捐米公益活動（藝響天開-I）', P],
    ['2024.11.02', '心智障礙者北區才藝大賽', B],
    ['2024.09.28', '桃園教養院 弱勢關懷公益演出（藝響天開-I）', P, 'g-VlUtey9fI'],
    ['2024.09.07', '桃園市春日里民中秋聯歡晚會', B, 'QZA1Q0Adtnw'],
    ['2024.08.24', '板橋大遠百', S, 'p1OuccfZOeM'],
    ['2024.08.18', '2024 功學社「賞心樂目」音樂會', B, 'iaPMQ7F49L0'],
    ['2024.08.17', '新莊宏匯廣場，部分所得捐助桃園教養院（樂行一善）', P],
    ['2024.08.03', '台灣關愛之家 公益慈善音樂會（藝響天開-I）', P, 'KAc4QcWDylI'],
    ['2024.07.21', '建國藝文特區街藝，捐助台灣關愛之家（樂行一善）', P, 'IDtJgq9xGrc'],
    ['2024.06.23', '建國藝文特區街藝，捐助台灣關愛之家（樂行一善）', P],
    ['2024.04.21', '關懷 0403 花蓮震災募款・建國藝文特區場次（樂行一善）', P],
    ['2024.04.14', '關懷 0403 花蓮震災募款・鶯歌光點美學館場次（樂行一善）', P],
    ['2024.02.25', '新北市普心公益推展協會 邀約演出', B, '-A1DAU8Umy4']
  ] },
  { year: '2023', note: '創立元年', items: [
    ['2023.12.27', '新北市林口區街藝演出', S],
    ['2023.12.24', '新北市板橋區「花漾聖誕」演出', S],
    ['2023.12.17', '台北市建國假日藝文特區街藝演出', S],
    ['2023.12.17', '台北市南投同鄉會演出／大直典華', B],
    ['2023.12.08', '台北市「等路下午茶」演出／Hi-Q 褐藻生活館', B],
    ['2023.12.03', '桃園市「國際身心障礙者日」演出／遠東 SOGO 中壢店', B, 'FNuK96yJayg'],
    ['2023.12.02', '新北市板橋區「花漾聖誕」演出', S],
    ['2023.11.26', '台北市建國假日藝文特區街藝演出', S],
    ['2023.11.25', '桃園市 112 年國際身障日表揚大會演出／中壢皇帝嶺餐廳', B],
    ['2023.11.19', '新北市板橋區演出', S],
    ['2023.11.11', '台北市建國假日花市 41 週年慶演出', B],
    ['2023.10.29', '台北市建國假日藝文特區街頭街藝演出', S],
    ['2023.10.28', '台北市 Hi-Q 褐藻生活館「等路下午茶」開場演出', B],
    ['2023.10.15', '建國假日藝文特區公益募款，當日所得全數捐贈（協助腦麻兒童手術及電動輪椅）', P],
    ['2023.10.14', '新北市板橋區演出', S],
    ['2023.10.08', '桃園市中壢區演出', S],
    ['2023.10.07', '新北市板橋區演出', S],
    ['2023.10.01', '桃園市桃園區演出', S],
    ['2023.09.30', '桃園市假日花市演出', S],
    ['2023.09.24', '新北市板橋區演出', S],
    ['2023.09.17', '台北市建國假日藝文特區街頭演出', S],
    ['2023.09.09', '台中市國際扶輪 3462 地區扶青社邀約演出（星享道酒店）', B],
    ['2023.09.03', '台北市建國假日藝文特區街頭演出', S],
    ['2023.08.25', '台北市聯聖集團晚宴演出', B],
    ['2023.08.20', '台北市建國假日藝文特區街藝演出', S],
    ['2023.08.19', '新北市板橋區演出', S],
    ['2023.08.06', '台北市建國假日藝文特區街藝演出', S, 'XuJORhvsz2k'],
    ['2023.07.29', '桃園市桃園區演出（桃林鐵路成功陸橋下）', S, 'TU3Q2ZrV4H8'],
    ['2023.07.23', '台北市建國假日藝文特區演出', S, 'WcnyHnX4Qfs'],
    ['2023.07.16', '新北市板橋區演出', S],
    ['2023.07.13', '桃園市女子美容商業同業公會會員大會演出', B],
    ['2023.07.09', '台北市建國假日藝文特區演出', S],
    ['2023.06.25', '桃園市中壢區演出', S],
    ['2023.06.18', '台北市建國假日藝文特區演出', S],
    ['2023.06.10', '台北市建國假日藝文特區街藝演出', S],
    ['2023.06.04', '新北市板橋區演出', S],
    ['2023.06.03', '新北市板橋區演出', S],
    ['2023.05.28', '桃園市桃園區演出', S],
    ['2023.05.27', '桃園市桃園區演出（桃林鐵路成功陸橋）', S, 'bkwt_vLJTbE'],
    ['2023.05.21', '桃園市龍潭區演出', S],
    ['2023.05.20', '台北市建國假日藝文特區演出', S, 'WMPUBBrJQeQ'],
    ['2023.05.07', '台北市建國假日藝文特區演出', S],
    ['2023.04.29', '新北市春沐永續生活節演出／三峽國立臺北大學', B],
    ['2023.04.22', '台北市千歲盃全國 EMBA 棒壘球賽開場演出／內湖彩虹棒壘球場', B, 'j6kH2XQb05c'],
    ['2023.04.16', '台北市建國假日藝文特區演出', S],
    ['2023.03.26', '台北市華城扶輪社六周年社慶演出／大直典華', B],
    ['2023.03.19', '新北市「三峽綠茶季」演出／三峽臺北大學', B],
    ['2023.03.18', '新北市「三峽綠茶季」演出／三峽臺北大學', B, 'JAC-Xs2ftkE'],
    ['2023.03.12', '台北市建國假日藝文特區演出', S, 'hWpeF66Z91w'],
    ['2023.02.28', '桃園市戀戀魯冰花季／三水茗園演出', S],
    ['2023.02.25', '新北市安坑輕軌十四張站攤位演出', S],
    ['2023.02.03', '台北市士林開發春酒演出／西門町意舍酒店', B],
    ['2023.01.07', '桃園市捷毅國際演出／尊爵酒店', B]
  ] }
];

var MEMBERS = [
  { name: '黃麒瑋', tag: '輕度自閉症', role: '電子琴／吉他', img: 'm0', text: '性情溫順，喜歡烘焙、游泳、長跑、騎腳踏車，廚藝佳，從小便展現極佳音感。感官極度敏感、容易緊張焦慮，對音樂敏感度高、熱愛表演；加入樂團後展露自信，開啟對音樂的喜好。' },
  { name: '申新民', tag: '唐氏症・視覺障礙', role: '班長／電子吹管／陶笛', img: 'm1', text: '視神經嚴重萎縮、左眼全盲，僅靠右眼薄弱視力學習，需要特製放大樂譜輔助。個性樂觀正向、笑口常開，在舞台上真情流露、人緣極佳——只要有他在的地方就有歡樂。' },
  { name: '王韋婕', tag: '輕度智能障礙', role: '小小主持人／口風琴／鋼琴', img: 'm2', text: '性情直純，口條清晰。手指僵直、肌肉張力過大，學琴非常辛苦，但爽朗的笑容溫暖人心、惹人疼愛。' },
  { name: '謝政原', tag: '輕度自閉症', role: '口風琴／鋼琴', img: 'm3', text: '溫文有禮，音感絕佳、對音樂感受力強，以出色的鋼琴和口風琴展現絕佳演奏技巧，表演中洋溢歡樂與自信。' },
  { name: '洪冠羽', tag: '中度自閉症', role: '大提琴', img: 'm4', text: '低口語、構音困難，學琴過程倍增困難。秉持堅持、調整、再出發的信念，長期積累出學習音樂的成效，在表演中找到自信，展露燦爛又帥氣的笑容。' },
  { name: '周哲民', tag: '輕度智能障礙', role: '電子吹管／薩克斯風', img: 'm5', text: '個性天真樂觀、直爽，富正義感、喜歡幫助夥伴。從小喜愛音樂，表演認真投入，夢想成為街頭藝人，散播歡樂種子給大家。' }
];

var TEACHERS = [
  { name: '張忠義 老師', img: 't0', text: '澳洲詹姆士庫克大學音樂系榮譽學士，專精編曲與音樂製作。配樂作品包含《請叫我英雄》、《公子無雙》、《22K夢想起飛》等，曾入圍澳洲 APRA AMCOS 專業發展獎。' },
  { name: '鍾承翰 老師', img: 't1', text: '中國科大數位音樂音效專班畢業，駐唱歌手，並擁有高考社工師證照，除了音樂專業更有關懷弱勢的愛心。' },
  { name: '連佳欣 老師', img: 't2', text: '師範大學及中華福音神學院畢業，專精流行及爵士鋼琴演奏，多年教學經驗；現任樂團指揮。' },
  { name: '蘭碧玉 老師', img: 't3', text: '功學社資深音樂老師，熱情、活潑、親善，精通鋼琴、電子琴等多項樂器教學、編曲與樂團指導。' }
];

var NAV = [
  ['index.html', '首頁'], ['about.html', '關於我們'], ['performances.html', '表演經歷'],
  ['concerts.html', '藝響天開'], ['thanks.html', '特別致謝'], ['donate.html', '捐助公益']
];
var FB = 'https://www.facebook.com/profile.php?id=100088433787250';
var YT = 'https://www.youtube.com/@Angel_6_band';
var YT_UPLOADS = 'UUHpJoRJn5jaWOQYFqyG-zqQ'; // 頻道「上傳影片」播放清單，自動顯示最新影片

function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function ytThumb(id) { return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; }
function ytLink(id) { return 'https://www.youtube.com/watch?v=' + id; }
function certCard(c) {
  return '<button type="button" class="cert" data-img="' + esc(c.img) + '" data-name="' + esc(c.name) + '">' +
    '<div class="cert-img"><img loading="lazy" src="' + esc(c.img) + '" alt="' + esc(c.name) + ' 感謝狀"></div>' +
    '<span>' + esc(c.name) + '</span></button>';
}
function videoCard(s) {
  return '<a class="video" href="' + ytLink(s[3]) + '" target="_blank" rel="noopener">' +
    '<div class="video-thumb"><img loading="lazy" src="' + ytThumb(s[3]) + '" alt=""><span class="play" aria-hidden="true"></span></div>' +
    '<div class="video-body"><time>' + s[0] + '</time><span>' + esc(s[1]) + '</span></div></a>';
}
function header() {
  var here = location.pathname.split('/').pop() || 'index.html';
  return '<div class="review-bar">官網改版預覽稿・歡迎提供意見</div>' +
    '<header class="site-header"><div class="wrap">' +
    '<a class="brand" href="index.html"><img class="brand-logo" src="logo.png" alt="Angel-6 標誌"><span class="brand-name"><b>天公仔囝樂團</b><small>ANGEL-6・陽光天使</small></span></a>' +
    '<nav class="nav" aria-label="主選單">' + NAV.map(function (n) {
      return '<a href="' + n[0] + '"' + (n[0] === here ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
    }).join('') + '</nav>' +
    '<a class="btn btn-accent nav-cta" href="index.html#contact">邀約演出</a></div></header>';
}
function footer() {
  return '<footer class="site-footer"><div class="wrap">' +
    '<div class="foot-brand"><img src="logo.png" alt="" width="120"><span>天公仔囝ㄐㄧㄢˇ樂團｜Angel-6 陽光天使<br>臺北市政府文化局 第 2097 號演藝團體</span></div>' +
    '<div class="foot-contact">王團長　0988-001-922<br>w2221167@gmail.com　LINE：johnwang922</div>' +
    '<div class="foot-links"><a href="' + YT + '" target="_blank" rel="noopener">YouTube</a><a href="' + FB + '" target="_blank" rel="noopener">Facebook 粉絲頁</a></div>' +
    '</div><div class="wrap foot-copy">© 2024 天公仔囝ㄐㄧㄢˇ 樂團 | Angel-6 陽光天使</div></footer>';
}
function bindLightbox() {
  var dlg = document.getElementById('dlg');
  if (!dlg) return;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.cert');
    if (!b) return;
    dlg.querySelector('img').src = b.dataset.img;
    dlg.querySelector('img').alt = b.dataset.name + ' 感謝狀';
    dlg.querySelector('.dlg-name').textContent = b.dataset.name;
    dlg.showModal();
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('.dlg-close')) dlg.close(); });
}
function lightboxHtml() {
  return '<dialog id="dlg" aria-label="感謝狀"><img alt=""><div class="dlg-foot"><span class="dlg-name"></span><button type="button" class="btn btn-dark dlg-close">關閉</button></div></dialog>';
}
// 原官網圖片網址會過期：載入失敗時改顯示「照片待補」
document.addEventListener('error', function (e) {
  var t = e.target;
  if (!t || t.tagName !== 'IMG' || t.dataset.missing) return;
  t.dataset.missing = '1';
  var d = document.createElement('div');
  d.className = 'img-missing';
  d.textContent = '照片待補';
  d.setAttribute('role', 'img');
  d.setAttribute('aria-label', (t.alt || '照片') + '（待補）');
  t.replaceWith(d);
}, true);
document.addEventListener('DOMContentLoaded', function () {
  document.body.insertAdjacentHTML('afterbegin', header());
  document.body.insertAdjacentHTML('beforeend', footer() + lightboxHtml());
  bindLightbox();
});
