window.QUIZ_BANK_READY.then(() => {

window.QUIZ_IMAGES = {};
const imagePacks = new Map();
const figureSources = {"009cb37c71d2831aeb18.webp":"images-00.js","00afa79a3c53a995f948.webp":"images-00.js","019b69da3c0f206ce922.webp":"images-00.js","019c2ebc7330934b2dbf.webp":"images-00.js","021b7987925b963392ee.webp":"images-00.js","025d2a833b125fe095be.webp":"images-00.js","0309ae301ea357f3bc5f.webp":"images-00.js","031de36d0299bc525f0b.webp":"images-00.js","03333bc7614a5e65ec6c.webp":"images-00.js","03f41a4aba96d57b881f.webp":"images-00.js","050014cd2ab4d004a73f.webp":"images-00.js","0520d8ae3e6fd8fdad8e.webp":"images-00.js","0588714322d287df5bc3.webp":"images-00.js","05c16f723eaf24bd3594.webp":"images-00.js","0681575add3b3792da0b.webp":"images-01.js","072d1b5bd1cc922d67c1.webp":"images-01.js","073dfe5312708b156909.webp":"images-01.js","077019ab9a32bc305dbd.webp":"images-01.js","08323877279b931f8dc6.webp":"images-01.js","08ad64a2e1c952d4d3f9.webp":"images-01.js","08ba82a2e9b1ac2cb3b1.webp":"images-01.js","08c9f0f4525eacfcc00c.webp":"images-01.js","090837a7955b08fa4bd3.webp":"images-01.js","09dedc2c7df9e74d14c9.webp":"images-01.js","09f4165b48f5a5f3612a.webp":"images-01.js","0a03d9d31326776aab1a.webp":"images-01.js","0abb3532e2d87d7c298e.webp":"images-01.js","0b73a05e5a2b54bbabbf.webp":"images-01.js","0bb1e0ee8048579a237e.webp":"images-01.js","0c6b718b7abd5b138ad8.webp":"images-02.js","0ce200d2083980aca67a.webp":"images-02.js","0d92b40cdf0281b61389.webp":"images-02.js","0e1850c46b79778d5f7b.webp":"images-02.js","0efdbc82ca27a26783fe.webp":"images-02.js","0f957a16279bb78a1410.webp":"images-02.js","0fc74fad4555d1c24dd6.webp":"images-02.js","0fd38974f1324cf6a977.webp":"images-02.js","1034861f3976146702ea.webp":"images-02.js","107de702c2bd43e58b04.webp":"images-02.js","119568319f68152690b9.webp":"images-02.js","119d7af4a454e7ada316.webp":"images-02.js","11a9b5bcd751d9b7d2bb.webp":"images-02.js","11b93aadbbb3be740ba8.webp":"images-02.js","12ea3c14ad7d9de1ecc2.webp":"images-02.js","1372dc12a6d4f16a8367.webp":"images-03.js","13ae0098514805fd71fb.webp":"images-03.js","146ae6754715c312c438.webp":"images-03.js","14751230961784457173.webp":"images-03.js","15caff4f9f787bba31a9.webp":"images-03.js","160502a5bb55475f4e85.webp":"images-03.js","160fe8313126ed66e8b6.webp":"images-03.js","16baa2c169cdc03cee25.webp":"images-03.js","16d1c11adcddcf76b3a6.webp":"images-03.js","1708c2da40000e4c645a.webp":"images-03.js","186eda85bddfd84c822d.webp":"images-03.js","18f2e09229f6c6245b7f.webp":"images-03.js","198ecdd0ffdc17d6d81b.webp":"images-03.js","19eb75856579b3b870f5.webp":"images-03.js","19f62524e2bef1d3d38c.webp":"images-03.js","1a40ee56ae57d9354f2e.webp":"images-04.js","1a5b8fcf836f0beb51a1.webp":"images-04.js","1b35a6ae31aa9e2d89e4.webp":"images-04.js","1bb0604c6ab7ae0553fe.webp":"images-04.js","1c30b3b28a4101bee223.webp":"images-04.js","1cf1cbfd8048677e2d58.webp":"images-04.js","1d5ba3b5747c1b204e70.webp":"images-04.js","1d73afd214863f1d5d2c.webp":"images-04.js","1db33cc37970821270a1.webp":"images-04.js","1e2409903183a984d355.webp":"images-04.js","1e4dd52c9ce9aad3a443.webp":"images-04.js","1f7d400b77513fa1bdb6.webp":"images-04.js","2003c138536aa950715c.webp":"images-04.js","209cc12d4c0e74099047.webp":"images-04.js","20bd6e3400bf478bd31e.webp":"images-04.js","21c592b26b0e1f0778fd.webp":"images-04.js","23210f86209d667c64c1.webp":"images-04.js","23cd8b420921fe69434d.webp":"images-04.js","23e705a7f138d2dd8e91.webp":"images-04.js","241ddcef7a608b7cea63.webp":"images-04.js","2491bd43cc75d3396fa6.webp":"images-05.js","24b3cb885376315251a4.webp":"images-05.js","24b5ee3cbd9da27db67b.webp":"images-05.js","24e62adc7e9221e06441.webp":"images-05.js","25852f16731787e9c569.webp":"images-05.js","269229b698f5bdd343ee.webp":"images-05.js","26cf2d531fb8cf811cc0.webp":"images-05.js","270fdb45810c1a3e0870.webp":"images-05.js","27562c6f1d73b916a405.webp":"images-05.js","277b2d8afa669f07915b.webp":"images-05.js","2889673828f85ad54050.webp":"images-05.js","2897dc469063c59a6b34.webp":"images-05.js","29210c2982c240de861f.webp":"images-05.js","29bedb4e5079a39dd039.webp":"images-05.js","2a1ff43acfa1674f1f15.webp":"images-05.js","2b08da7700e78f788ca6.webp":"images-05.js","2b15a99350ebdd43d1b0.webp":"images-05.js","2b65acb25ca6f475d710.webp":"images-05.js","2c76b93fbfdbcc72a2bc.webp":"images-05.js","2cab1ea0083c5655b5bf.webp":"images-05.js","2ccc998d48e653bc8e00.webp":"images-06.js","2d8d33449e2e08dcaaab.webp":"images-06.js","2d9d772192e5b1c80022.webp":"images-06.js","2dd3d781d576bcb70e40.webp":"images-06.js","2e099ee15e9a55950ce7.webp":"images-06.js","2ea1fbb7c22a992c0a99.webp":"images-06.js","2ed3e6623439c71445b6.webp":"images-06.js","2ee82bfdb221339e60be.webp":"images-06.js","2f3b5b6760a0fadcb491.webp":"images-07.js","2fa46f21a6f3b7acd1d8.webp":"images-07.js","301b773baf071c64abff.webp":"images-07.js","31157a677361b15b62d2.webp":"images-07.js","313b5dd6c2e17bfa90c0.webp":"images-07.js","31b3f9d36be1a97d32e5.webp":"images-07.js","31d2e883efa7a075e856.webp":"images-07.js","31fae528e9ff59175133.webp":"images-07.js","32c9b2d8b6b2f0b47ddb.webp":"images-07.js","32d0fcb966c5cdf3b2a2.webp":"images-07.js","338c64ec3bf0ecddef0e.webp":"images-08.js","3453975e23a2e6fb2565.webp":"images-08.js","34b53f3d6f6af46b6d2e.webp":"images-08.js","34d06388de3bc77cf7df.webp":"images-08.js","3507ce2c68d65448745c.webp":"images-08.js","365fc42993bbb9784d4d.webp":"images-08.js","367d5dc160e3f1fb150e.webp":"images-08.js","3739b8bb5147e46c7b9b.webp":"images-08.js","386312b99bc753e0acf5.webp":"images-08.js","38a9dd56d2a41c987ba8.webp":"images-08.js","3a4c93831507c5465ace.webp":"images-08.js","3b168ab6ec772f309fde.webp":"images-08.js","3b1decc588ce50942ff0.webp":"images-08.js","3bbafeebcf31d8abb956.webp":"images-08.js","3bcb37a2bc6d670d8504.webp":"images-08.js","3c96203e61fff7ce65d8.webp":"images-08.js","3cb6d3346503f7d745af.webp":"images-08.js","3cecf25137f4db115145.webp":"images-08.js","3dbb2759a2a612311d33.webp":"images-09.js","3dd086c35f99481bf7ed.webp":"images-09.js","3dea806c701a1f19842e.webp":"images-09.js","3deefe915960edd6a3c9.webp":"images-09.js","3e18a5a4081eb55d40c4.webp":"images-09.js","3e77458cd0154973be77.webp":"images-09.js","3e826d9c32c8a92034fd.webp":"images-09.js","3ee16f9df5c6ba902a50.webp":"images-09.js","3f5bc28f29f9ceb95a69.webp":"images-09.js","3f695e2a7dddb1055f80.webp":"images-09.js","3f9a9bad1f3425dc11c6.webp":"images-09.js","40064db8d77900b98e6d.webp":"images-09.js","408928c181aa311c4e62.webp":"images-10.js","416d78a6f7e41b2c23c7.webp":"images-10.js","41947828df97f1491640.webp":"images-10.js","41a7c8b9bc7c5481bd87.webp":"images-10.js","421867b321951351b6a5.webp":"images-10.js","4219b16461cf66259ca2.webp":"images-10.js","4277711f058c94724d0c.webp":"images-10.js","432572c89cb4ca3e5510.webp":"images-10.js","4366975a240a094643fa.webp":"images-10.js","43e13d90f13ea856bb11.webp":"images-10.js","44963e2fa29393c3cc30.webp":"images-10.js","45234cf5d0910d0d780f.webp":"images-10.js","4550d9010d468f7c4abf.webp":"images-10.js","46131ef482c129f4f459.webp":"images-10.js","46211a8e2726e001da51.webp":"images-10.js","46fe09ff199be0ec3eac.webp":"images-10.js","475510608a3a063077ab.webp":"images-11.js","4799a7a2d7151e3db84d.webp":"images-11.js","485172786dc1fbce3414.webp":"images-11.js","4861941769087771c9f2.webp":"images-11.js","489b8d9663040e64cfdc.webp":"images-11.js","495b3cdf6bdba60d5423.webp":"images-11.js","495d35bb9d5bce4fade4.webp":"images-11.js","49e43e4c4e835a2a57a9.webp":"images-11.js","4a149a4a23e42e4bcdae.webp":"images-11.js","4a4dadc32be63573888c.webp":"images-11.js","4ac302d4e981414daeb8.webp":"images-11.js","4b5784a2e178efbc38ce.webp":"images-11.js","4bb4aa1ae060239f78ff.webp":"images-11.js","4cfb922f48c779071d83.webp":"images-11.js","4d913fa9c6b574e35bef.webp":"images-11.js","4dd72f92b6e9fe6f23bc.webp":"images-12.js","4dfa5734fb19bb8227db.webp":"images-12.js","4e8cd8a7e0750c7ee9a2.webp":"images-12.js","4f2b8bf419369989b56c.webp":"images-12.js","4f567a7daf7df5d7761e.webp":"images-12.js","5087ebf5d87e7460ab70.webp":"images-12.js","50de92ee698266158c4d.webp":"images-12.js","50f00bf2b44ff5dba7d4.webp":"images-12.js","51622c19072dc3d135db.webp":"images-12.js","53dffb6857251376303a.webp":"images-12.js","53f83c32df9565e9745c.webp":"images-12.js","5422c11c55234e743087.webp":"images-12.js","554319583a97c8337bc6.webp":"images-12.js","5548aa3ffbbdd0567c72.webp":"images-13.js","5570a9060f445cc676dd.webp":"images-13.js","55aad2801491cb211373.webp":"images-13.js","564bd8be21e9f8f1be73.webp":"images-13.js","56772048fb8b6ab6bbd6.webp":"images-13.js","56a78e9a149f3aa34a89.webp":"images-13.js","56c91fe1de1186f25ccb.webp":"images-13.js","57368bb7a3bb3526bc6c.webp":"images-13.js","57665600f6cdca3f11a3.webp":"images-13.js","57dc35eb7596f36d49ff.webp":"images-13.js","5865f5a70519e7da991d.webp":"images-13.js","586d4375090b6d5803cc.webp":"images-13.js","58f7cf417f6ca12edbd9.webp":"images-13.js","599a12ab4b5655e4268b.webp":"images-13.js","59f14ba6c52f91c10367.webp":"images-13.js","5b23923b2530fc44b29b.webp":"images-13.js","5b284fcc14ed16c58add.webp":"images-13.js","5b90b4e57db719f77555.webp":"images-14.js","5d8d5214b053076497ea.webp":"images-14.js","5dcf1c29a354b9c8f9ee.webp":"images-14.js","5e4faff7d68c085a0967.webp":"images-14.js","5ed98f728df8cdafdfec.webp":"images-14.js","5f14bf51256a4567dfd2.webp":"images-14.js","5fbbb17d6fc32f913be9.webp":"images-14.js","60a039e063ad6065635d.webp":"images-14.js","60bce4bbd8e848890e71.webp":"images-14.js","60e8f1faa3bf9b5ba9c0.webp":"images-14.js","6174e816e32b8fd5dcd6.webp":"images-14.js","63c320e67805d61a1fb9.webp":"images-14.js","65b114488a77cbd1b794.webp":"images-14.js","661f73247a0ded296c10.webp":"images-14.js","6665643e52833cf8f0f7.webp":"images-14.js","671d3c2553b360b6abcf.webp":"images-14.js","67ee4bf91342c0cc6c28.webp":"images-14.js","6822a22a73a549ebcbf0.webp":"images-14.js","6837f4b8d8b03e01b5a1.webp":"images-15.js","68b7774ed9924ac7ec71.webp":"images-15.js","6944f0d36001d171dbfa.webp":"images-15.js","6a0fdd17c81d0495431e.webp":"images-15.js","6a5baa6b49fb5f78e50a.webp":"images-15.js","6a719af2ab65466695a5.webp":"images-15.js","6a94afc1fa9d73f0c08b.webp":"images-15.js","6b14673c2071afc57662.webp":"images-15.js","6b168d56c393dcbe1073.webp":"images-15.js","6b8c77b90873bdfa41ef.webp":"images-15.js","6c3220fe55dce4660ac8.webp":"images-15.js","6c5f87aac13bd509e299.webp":"images-15.js","6c6db10ecb592c7dd0f6.webp":"images-15.js","6ca9c75a9911a0ee7e7b.webp":"images-15.js","6cae6e53493111f77d37.webp":"images-15.js","6d195db02819da993c3d.webp":"images-15.js","6d42044c232ba23a1935.webp":"images-16.js","6d92f8400d4830168e23.webp":"images-16.js","6d9fc04f9edb3c44a51a.webp":"images-16.js","6e1c4ad79cfa7483b0d7.webp":"images-16.js","6e5f53557b420e9539aa.webp":"images-16.js","6eed3ea9953082d3bca7.webp":"images-16.js","6f24ef9d122b4dce8ef8.webp":"images-16.js","70493a525b81ae4e9db3.webp":"images-16.js","7061c30c6d0ded9acbe0.webp":"images-16.js","70bf91fcee51c84dcf7c.webp":"images-16.js","71568329c074e96b7cd1.webp":"images-16.js","7174f1acb183a61f39c6.webp":"images-16.js","7184505989d49c317dd6.webp":"images-16.js","71f25ea86a4d59f33a67.webp":"images-16.js","72c19fd30d66b55307ad.webp":"images-16.js","72e25d58dbd9aa4cd1b9.webp":"images-16.js","734122ebfebb4527a5c1.webp":"images-16.js","7428d73cc694ef263134.webp":"images-17.js","74dce68dbe73b2b2c8f3.webp":"images-17.js","74f3c7f81643801a3f7b.webp":"images-17.js","759b6131eca598e94869.webp":"images-17.js","75bbece8830ca3a13945.webp":"images-17.js","75d4d61a5cf5ebb38f2c.webp":"images-17.js","761fef29152046b84767.webp":"images-17.js","766bb47287dedbee2b28.webp":"images-17.js","769bcd57883230273b11.webp":"images-17.js","77321d36770474f6481b.webp":"images-17.js","7792ba302293a18f4492.webp":"images-17.js","7802e6b75a9704e27e65.webp":"images-17.js","7810567fd2856ef01158.webp":"images-17.js","7866086f77529e0c4a5d.webp":"images-17.js","788f33d7e513d1ecde8a.webp":"images-17.js","78e0bceee1f80d71d472.webp":"images-18.js","797299174fd7ef04d035.webp":"images-18.js","79e15788e0ed898d3963.webp":"images-18.js","79e51a7706aafda92982.webp":"images-18.js","79f847c6b13e5d99217f.webp":"images-18.js","7a53134892436d5870f2.webp":"images-18.js","7a9314b3206922686c6e.webp":"images-18.js","7ad5df83e5abb56fe1b2.webp":"images-18.js","7af335e52bc60a0c31da.webp":"images-18.js","7bdd67e661a967c7dc8b.webp":"images-18.js","7cdbd1a3c598ade8d481.webp":"images-18.js","7d93302c5b3a676e9596.webp":"images-18.js","7d95506db2f1e0cb2921.webp":"images-18.js","7e195303f060846c521a.webp":"images-18.js","7ee34445166613054131.webp":"images-18.js","7eea847738f153d8ef4e.webp":"images-18.js","7f10cdb3c439550acc2d.webp":"images-18.js","7f19c6e341d5a3749c44.webp":"images-18.js","80169003b68dcef2254d.webp":"images-19.js","80f422ac6b466e63a32b.webp":"images-19.js","813753d05ed2937986da.webp":"images-19.js","816584b247e95c4b30ce.webp":"images-19.js","81b158ecf5b8a5776002.webp":"images-19.js","8261979c8c06c58e1671.webp":"images-19.js","8300df7118d6d11695e3.webp":"images-19.js","834aa72130584e019a96.webp":"images-19.js","83f893db69eb4240e008.webp":"images-19.js","848db493dba48b15ea3a.webp":"images-19.js","852aba88d3ee6c561cb9.webp":"images-19.js","8542eb54c66a630cc17d.webp":"images-19.js","855ce1cad18c8b0bf1c0.webp":"images-19.js","85686180525bfe84a064.webp":"images-19.js","86015709909f5e242958.webp":"images-19.js","86435b6aca3ea1cac798.webp":"images-19.js","8649b66619dcbe40b7b9.webp":"images-19.js","868a00716835274e856e.webp":"images-19.js","86aceef5d38725009ec4.webp":"images-19.js","86b32c28c2ba9fd4cc2e.webp":"images-19.js","8745ef518bd626756411.webp":"images-19.js","8759cdb57dbf408d167a.webp":"images-19.js","87802523cd496dff8af7.webp":"images-20.js","87893b49b5c3a7b9e364.webp":"images-20.js","888dc8ec98a01dcca6e7.webp":"images-20.js","88cb6eb93867388d4f26.webp":"images-20.js","89416502d0323ae6e297.webp":"images-20.js","89dd98724ee322f2be66.webp":"images-20.js","8a445b6f837fc3a84e68.webp":"images-20.js","8a8118a806b4c1cfb34d.webp":"images-20.js","8aa28efc0f699084326b.webp":"images-20.js","8aa9f575c1e9d1207050.webp":"images-20.js","8b3fb2dfb80c111dfd24.webp":"images-20.js","8b664b1a69306c51b912.webp":"images-20.js","8ba896dcc4b8761ffe62.webp":"images-21.js","8c3793b3790ad71d0a3d.webp":"images-21.js","8d51815c0fda733e6341.webp":"images-21.js","8d7486d14c64dee058c4.webp":"images-21.js","8dc0d275dcd61f6a0a81.webp":"images-21.js","8e2b9cbf782755692df3.webp":"images-21.js","8e57454d14dee4a32dff.webp":"images-21.js","8ecb7a383e5ea205752e.webp":"images-21.js","8ef2712fe390cc09fbf8.webp":"images-21.js","8ef3ff71b09b07e4056d.webp":"images-21.js","8f103eda5c66efd4363f.webp":"images-21.js","900dc92376d7832ed702.webp":"images-21.js","90405f1ad93ded91093e.webp":"images-21.js","9040eab1613efb4ac71c.webp":"images-21.js","91c3109f07e1b97ceef9.webp":"images-21.js","91e28f0b37f0c0370bd4.webp":"images-21.js","923849329f5e78bd0f81.webp":"images-21.js","923b9af66cb26d8bd0a4.webp":"images-21.js","926ae0b246f88089ca3c.webp":"images-21.js","92974aaabb845ede398f.webp":"images-21.js","93665bfc81886959c093.webp":"images-21.js","9370a384b11ecdb06542.webp":"images-21.js","93c6ec63db9ab1d8db7f.webp":"images-22.js","94002f8bb0a55beccd84.webp":"images-22.js","943568b99c52e208316d.webp":"images-22.js","94c7a9ef2ce6cf2545d1.webp":"images-22.js","94e99da78c9d07d8c2a5.webp":"images-22.js","9629462b0540011a3e68.webp":"images-22.js","96767ee36f3f30d9a054.webp":"images-22.js","96b9ca2944ce20ac493a.webp":"images-22.js","97332289804f0ef55667.webp":"images-22.js","97ff277cfd27eedb2705.webp":"images-22.js","997f3d7eda6873668453.webp":"images-22.js","9ab4165d001b7603edbd.webp":"images-22.js","9ac734087e57601d1f5f.webp":"images-22.js","9ada2b3b413f6209e0b4.webp":"images-22.js","9b4ea0c45eb5d8eab5f7.webp":"images-22.js","9b5c6a4c12ab1710bc95.webp":"images-22.js","9bceed0a1ae59a3a95c0.webp":"images-22.js","9c618a77a11c1d8d1967.webp":"images-23.js","9cb42a0875a45a777cb6.webp":"images-23.js","9dd4d40df93533b7349f.webp":"images-23.js","9e9605295aa5588f34c7.webp":"images-23.js","9fa0dce7f222498a6c9e.webp":"images-23.js","a04ddb8b63bbb0279c40.webp":"images-23.js","a0ad8cdafca0f5d553c4.webp":"images-23.js","a0cacbf73dfb8bad13af.webp":"images-23.js","a0f26b206c89afa78aa2.webp":"images-23.js","a1154f6ee66560e371ee.webp":"images-23.js","a188a96b2e163fb3b888.webp":"images-23.js","a1a72016a193d6dfbce7.webp":"images-23.js","a34790044123140f5e81.webp":"images-23.js","a3d697001a08dba65051.webp":"images-23.js","a4106823ccdb401580da.webp":"images-23.js","a49d5a0111683d8865f6.webp":"images-23.js","a4c1d81dd8c212d5876d.webp":"images-23.js","a4c38d63eecb5f977f8d.webp":"images-23.js","a4d8f37370ec9a9b08a8.webp":"images-23.js","a4dec9eaa2f18d2fb10e.webp":"images-24.js","a514fc665b7c1626099c.webp":"images-24.js","a59f3bf0b974184d0584.webp":"images-24.js","a72a87f8bc35ebbbda4e.webp":"images-24.js","a742ab78ca40594c6663.webp":"images-24.js","a77ed46b98d6baf969bb.webp":"images-24.js","a82cdd2ac155be937ec5.webp":"images-24.js","a8e3ad3874541594f927.webp":"images-24.js","a8ff9de234ae703ee9e5.webp":"images-24.js","a997c822170a3a21a56d.webp":"images-24.js","aa22fde566668f9590ed.webp":"images-24.js","aa60f020afa5d81858dc.webp":"images-24.js","aa85c5646ea36ac645a7.webp":"images-24.js","aab95231be0477928bd9.webp":"images-24.js","aaf53c5362415f5815fd.webp":"images-25.js","ab164e24b891a0ac49d9.webp":"images-25.js","ab29fed1aea495da53a4.webp":"images-25.js","ab5f12a9f94d6d3bbb36.webp":"images-25.js","ab919b17d4b988edf188.webp":"images-25.js","abc9d4111842b837c46d.webp":"images-25.js","abe1b844bedb0f0540fc.webp":"images-25.js","abf058c437be17dd91d5.webp":"images-25.js","ac489d9550914c736269.webp":"images-25.js","ac7d6d2a3d8abdb4c5f8.webp":"images-25.js","ac9b7d6a013d04ed401e.webp":"images-25.js","ac9edf14f75b9d3c3108.webp":"images-25.js","ac9eea84a7f6fda38d3d.webp":"images-25.js","acd3920c6f1f3d809566.webp":"images-25.js","ad7794fccbb3c7652114.webp":"images-25.js","ada133851f192b0d07de.webp":"images-25.js","adaf14b6270dd99c1019.webp":"images-25.js","adf70fa569a7663c923f.webp":"images-26.js","ae4768c5cae8df368a48.webp":"images-26.js","ae7e071bbe6688ae721d.webp":"images-26.js","aef93542c26456e83a76.webp":"images-26.js","af367740d3fb54468f99.webp":"images-26.js","b02bca17960bf2b3ec49.webp":"images-26.js","b03e2ab363b6d2a584d0.webp":"images-26.js","b04a1b842c3acecdaf76.webp":"images-26.js","b08636bbf0d8da424a59.webp":"images-26.js","b09c265332a2feb38a7e.webp":"images-26.js","b0f9aacf70bb51b196ac.webp":"images-26.js","b1677e94c415f2d97c28.webp":"images-26.js","b1c6a300fabb579008bd.webp":"images-26.js","b1ccf03f631e3abfc81f.webp":"images-26.js","b1cfc41aa360c5430f50.webp":"images-26.js","b1ed69c850cea11d2eb6.webp":"images-27.js","b243f93829975664b379.webp":"images-27.js","b2696565e7321abacb26.webp":"images-27.js","b2b01b8cb06744f1c496.webp":"images-27.js","b3283110cc9f7be18905.webp":"images-27.js","b3adad34647c4cd12de5.webp":"images-27.js","b4552413676d925fc7e9.webp":"images-27.js","b47eef4240b6b382da96.webp":"images-27.js","b4efe5d377c5f088f704.webp":"images-27.js","b50795ce0b37fd1fabc5.webp":"images-27.js","b50cd3cb8835230692cd.webp":"images-27.js","b514ab077ae49f4af8c5.webp":"images-27.js","b677bf1b2ea843515e5c.webp":"images-27.js","b6d7ba57cdcb144ff296.webp":"images-27.js","b6e55140fa3cbaba7d18.webp":"images-27.js","b70f0bfdfa90582a3123.webp":"images-27.js","b7139847d170f51194de.webp":"images-27.js","b75ed0ef6fca64687048.webp":"images-28.js","b763fa74a18d6bf9012b.webp":"images-28.js","b7abd0c4b3d6ca93e338.webp":"images-28.js","b7b2cb046e2af30e3624.webp":"images-28.js","b823ba3f203e4ddae425.webp":"images-28.js","b830054fb5e55b2e47a6.webp":"images-28.js","b839adef74120db67a5e.webp":"images-28.js","b8957171c0d9694e593d.webp":"images-28.js","b8a3715de96a81fe8297.webp":"images-28.js","b90f6a0bca2b952fe783.webp":"images-28.js","b95ecc8c82ee5ee5ce48.webp":"images-28.js","ba83abd5b38f956500f3.webp":"images-28.js","bb4d3fdbb60ef8b2aa87.webp":"images-28.js","bb9f782ee0f9680f3e94.webp":"images-28.js","bd0c9bdae22edd44ec4c.webp":"images-28.js","bdd4d4d1a6bdab022be7.webp":"images-28.js","be3418af60146ae5eb75.webp":"images-28.js","be3543b6667edd476679.webp":"images-29.js","be710ed9a0fdecf2ec7a.webp":"images-29.js","bf1778b1e8c0032da418.webp":"images-29.js","bf195ee39b15c82538d8.webp":"images-29.js","bf573d1eb2aabde851b9.webp":"images-29.js","bf5f3381491efc09f288.webp":"images-29.js","bf653965bd6706866a88.webp":"images-29.js","c0351a7c1d10565b5044.webp":"images-29.js","c12f333741fc5aaa5822.webp":"images-29.js","c14c1c37038625223a9a.webp":"images-29.js","c18c592e18f733df2a4d.webp":"images-29.js","c2165a42a6aaf06df7ef.webp":"images-29.js","c274ea3de96837b1ac6c.webp":"images-29.js","c2a9f476252c05b82d67.webp":"images-29.js","c31a23eab6a1fbf4468a.webp":"images-29.js","c3707aeb9681ed68c397.webp":"images-30.js","c3d1c3e07d8a7040758c.webp":"images-30.js","c48527f65a012c9e3d40.webp":"images-30.js","c4c775de5d146e1a89f4.webp":"images-30.js","c544e47c3ccebbf0152a.webp":"images-30.js","c6f4eb656f1ce537bb04.webp":"images-30.js","c766558b31278c8e86d2.webp":"images-30.js","c84c5f1ff59e91d8e583.webp":"images-30.js","c8b4f43ef9b3bc17ba4d.webp":"images-30.js","c8d4a59a0cda6ac5a528.webp":"images-30.js","c927a17d3abd3ca3479d.webp":"images-30.js","c9688ca105a610a21ca5.webp":"images-30.js","c99166e7902f5f210eb3.webp":"images-30.js","c9a427bce23644d759c1.webp":"images-31.js","c9ccd67deed40afe6b97.webp":"images-31.js","ca0b4071f303069a98b6.webp":"images-31.js","ca6e6229fa3ba2877785.webp":"images-31.js","ca8b6c633308097652b9.webp":"images-31.js","caaef2f434898c480f88.webp":"images-31.js","cba6e72476b641ab061e.webp":"images-31.js","cbf0977c8264d3f51293.webp":"images-31.js","cc67a6d6011196992322.webp":"images-31.js","cc7fafae65d1dc02d90a.webp":"images-31.js","cc935cb69263b6dd663a.webp":"images-31.js","cc97d735846a053943de.webp":"images-31.js","cd3c55f18be3e641d5f5.webp":"images-31.js","cd72413f4d336b8a1e44.webp":"images-32.js","cda88afbd8cb0f707c0c.webp":"images-32.js","cedc64d4ea6240ee3d3f.webp":"images-32.js","cf5a51a39d49b1201ea8.webp":"images-32.js","d057473005f70f352855.webp":"images-32.js","d0f155db2cb0cb2471f3.webp":"images-32.js","d1e80892de220f955e1b.webp":"images-32.js","d2e242240aed187feee7.webp":"images-32.js","d34f6a9ec08299bb3209.webp":"images-32.js","d42015b62f55b0c22ddf.webp":"images-32.js","d4755856661fdeb76307.webp":"images-32.js","d4778208205a4b4bfe85.webp":"images-32.js","d4db2d0b3df83136bb2f.webp":"images-32.js","d52ad153cb89a861140e.webp":"images-32.js","d53892a15386efca8da8.webp":"images-32.js","d545720fc0a752dfad5f.webp":"images-32.js","d59032a87fda929fce54.webp":"images-32.js","d5f3416e8246b99718a0.webp":"images-32.js","d654209acc94e81c1b24.webp":"images-33.js","d68e55a1334a043a6f22.webp":"images-33.js","d6e9beaa78cc91583a06.webp":"images-33.js","d768a691532bc1dea84d.webp":"images-33.js","d7be8582889da5e9f87d.webp":"images-33.js","d84f1243ae4fb687650f.webp":"images-33.js","d902060b4471f2184974.webp":"images-33.js","d9c2d26ed4b2033f2da4.webp":"images-33.js","d9d7a75e243173896c6c.webp":"images-33.js","d9e02334afd6325cdaa6.webp":"images-33.js","da1a8c726d83162f2fd9.webp":"images-33.js","da240a5732bf6d01f91f.webp":"images-33.js","da47ab32547dbf848027.webp":"images-33.js","da535c71db1cf728645b.webp":"images-33.js","dabbf7c5a9f227b0df40.webp":"images-33.js","dc3ab5ace5fbd759e3a5.webp":"images-33.js","dccb22e910f74111ccbc.webp":"images-33.js","dcfbf484dda17a5dbc6f.webp":"images-33.js","dd4515fe489c405142f3.webp":"images-34.js","dda3fe2a4acd9461c94d.webp":"images-34.js","df4d4f13907fffada9a0.webp":"images-34.js","df8293fcc2af45b080b5.webp":"images-34.js","e05ab4b87c97d4fa93a1.webp":"images-34.js","e07b2461c7e5af066a97.webp":"images-34.js","e0b10acbf6f0b4e34803.webp":"images-34.js","e0da8eee83b0b667d9aa.webp":"images-34.js","e1709162639972cec927.webp":"images-34.js","e1aa83841d346343ee4f.webp":"images-34.js","e1fe3bfa25cf941f3754.webp":"images-34.js","e21a2c86ac790a64f2a6.webp":"images-34.js","e22d95ec1dcfe0083416.webp":"images-34.js","e409ab2b5941c646e07b.webp":"images-35.js","e4ba8ed5d997d9784f78.webp":"images-35.js","e527cc7e6041a9d357d3.webp":"images-35.js","e5385b1d8c39aa2fe4bb.webp":"images-35.js","e5445ad619d085b7b422.webp":"images-35.js","e5696cd11e62da28ba4d.webp":"images-35.js","e599bcdecc8268d2cec6.webp":"images-35.js","e6583512574ed9c6bf77.webp":"images-35.js","e663413f0d3c03fc746e.webp":"images-35.js","e6754e2bee5d3d2f4c16.webp":"images-35.js","e69aab31b7d955a9b6af.webp":"images-35.js","e781af91457cce9cb27a.webp":"images-35.js","e7a2b36cafdcfa75c83f.webp":"images-36.js","e7d4a757a7ea5d4f5bb2.webp":"images-36.js","e7e79e68b7c6e7e9801a.webp":"images-36.js","e7f3c657a26e3e340a9a.webp":"images-36.js","e8019cad38bd31fd7262.webp":"images-36.js","e82e5325e469fc94cfcf.webp":"images-36.js","e86dc954203aa8dd0e75.webp":"images-36.js","ea0854f3c8970cc42287.webp":"images-36.js","ea9a8ff5eafe929d2766.webp":"images-36.js","eb67e96bf4b6bcf4d431.webp":"images-36.js","ebcd937dc5785ddd3d21.webp":"images-36.js","ebd551a09bb2a3e44953.webp":"images-36.js","ebfd93564caa5e60415a.webp":"images-36.js","ecc398e6cd17bed26c93.webp":"images-37.js","ee8aa56c549921e1e745.webp":"images-37.js","eeccce663fef20635959.webp":"images-37.js","f043c8512c24fcc1e4c8.webp":"images-37.js","f0ab3251ab55faa44e75.webp":"images-37.js","f2941af00a64fdc178d4.webp":"images-37.js","f2b9468c746b63079812.webp":"images-37.js","f3c16ce2633f55e55b8f.webp":"images-37.js","f3d586c33c0179599515.webp":"images-37.js","f3e5289bff2e79c1c1f4.webp":"images-37.js","f45ff5b0499d0fb5351b.webp":"images-37.js","f4cafb20c5ba22789f8d.webp":"images-37.js","f4ffa9665e98ba3867fa.webp":"images-37.js","f583949d5846a0e0ffa0.webp":"images-37.js","f5e7b2050975413872d3.webp":"images-37.js","f67bca151468b060527b.webp":"images-37.js","f6a4e5b123fdbbc92173.webp":"images-37.js","f7a5fbaaa789d8d06775.webp":"images-37.js","f80df88f016e8b2b9870.webp":"images-38.js","f817c35573f45ca9da94.webp":"images-38.js","f81ff42b870c4da42687.webp":"images-38.js","f874b4e45e297e66ac03.webp":"images-38.js","f886caaada8e75ef46f4.webp":"images-38.js","f8914aa166e61f3f06e8.webp":"images-38.js","f89a314571131bc604dd.webp":"images-39.js","f8bb7fbe6afd3bb7c40b.webp":"images-39.js","f8e6d25cd87887ab2cc2.webp":"images-39.js","f931d17f9abe5a7b98fd.webp":"images-39.js","f99413cba582edbee7da.webp":"images-39.js","f9fe2b44c5e8e95e1199.webp":"images-39.js","fa60d48e52c08e0bb543.webp":"images-39.js","fad695adef4c7b308094.webp":"images-39.js","fb784f070e5ef9e6d34e.webp":"images-39.js","fbc351395276b89faaa9.webp":"images-39.js","fbe292422655ba3e0ae5.webp":"images-39.js","fc2c070aeee97c612b27.webp":"images-39.js","fc33eee629deda7dc14a.webp":"images-39.js","fc3768978743ac96e7af.webp":"images-39.js","fc3a5182bd1cd0c3f7f3.webp":"images-39.js","fc3ac4955979d316f826.webp":"images-40.js","fc8e4b65e61f2b85bc49.webp":"images-40.js","fd0a5079cdf7a276a3ea.webp":"images-40.js","fd2c69d34cd5a5986491.webp":"images-40.js","fd5a9c3a178ed681e130.webp":"images-40.js","fdb0d59f5c1e2f443472.webp":"images-40.js","fe4fa049739ad78dbd53.webp":"images-40.js","fe57c0b6f6088febed81.webp":"images-40.js","fe627df7440094af29df.webp":"images-40.js","fe7c77aecdee84c11e29.webp":"images-40.js","fe93f0dae3f44766a659.webp":"images-40.js","ff20f2bacaaaa1c9b289.webp":"images-40.js","ff9e93834f6f85021ee2.webp":"images-40.js"};

function hydrateFigures() {
  for (const image of document.querySelectorAll('img[data-figure]')) {
    const name = image.dataset.figure;
    delete image.dataset.figure;
    const path = figureSources[name];
    if (!imagePacks.has(path)) {
      imagePacks.set(path, new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = path;
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
      }).catch(() => {
        imagePacks.delete(path);
      }));
    }
    imagePacks.get(path).then(() => {
      const encoded = window.QUIZ_IMAGES[name];
      if (encoded) image.src = 'data:image/webp;base64,' + encoded;
      else image.alt += '（图片加载失败，请刷新页面）';
    });
  }
}

'use strict';

const books = window.QUIZ_BANK || [];
const bankById = new Map(books.map(book => [book.id, book]));
const questions = books.flatMap(book => book.questions.map(question => {
  question.id = `${book.id}/${question.chapter}/${question.number}`;
  question.bookId = book.id;
  return question;
}));
const byId = new Map(questions.map(question => [question.id, question]));
const modeNames = {practice: '顺序练习', exam: '模拟考试', study: '背题模式', wrong: '错题重练', favorites: '收藏复习', search: '搜索结果', 'exam-review': '试卷回顾'};
const STORAGE = 'radiation-safety-2022-v1';
const main = document.querySelector('#main');
const dialog = document.querySelector('#dialog');
const count = new Intl.NumberFormat('zh-CN');
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const fmt = value => count.format(value);
const correct = (answer, selection) => answer.length === selection.length && answer.every(letter => selection.includes(letter));
const scoped = scope => scope === 'all' ? questions : questions.filter(question => question.bookId === scope);
let data = load();
let session = null;
let page = 'home';
let searchQuery = '';
let sheetBlock = 0;

function load() {
  const blank = {scope: 'all', stats: {}, favorites: {}, practice: {}, exam: null};
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE));
    if (!saved || typeof saved !== 'object') return blank;
    for (const key of ['stats', 'favorites', 'practice']) {
      if (saved[key] && typeof saved[key] === 'object') blank[key] = saved[key];
    }
    if (bankById.has(saved.scope)) blank.scope = saved.scope;
    if (saved.exam?.ids?.length && saved.exam.ids.every(id => byId.has(id))) blank.exam = saved.exam;
  } catch (error) {
    return blank;
  }
  return blank;
}

function save() {
  try {
    localStorage.setItem(STORAGE, JSON.stringify(data));
  } catch (error) {
    announce('浏览器无法保存本次学习记录');
  }
}

function announce(message) {
  document.querySelector('#announcement').textContent = message;
}

function updateNav() {
  const wrong = questions.filter(question => data.stats[question.id] === false).length;
  const favorites = questions.filter(question => data.favorites[question.id]).length;
  document.querySelector('#nav-wrong').textContent = wrong ? fmt(wrong) : '';
  document.querySelector('#nav-favorites').textContent = favorites ? fmt(favorites) : '';
  for (const button of document.querySelectorAll('nav [data-action]')) {
    const selected = page === 'home' ? button.dataset.action === 'home' : button.dataset.action === session?.mode;
    if (selected) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  }
}

function showHome(restoreFocus = true) {
  page = 'home';
  session = null;
  main.replaceChildren(document.querySelector('#home-template').content.cloneNode(true));
  const pool = scoped(data.scope);
  const answered = pool.filter(question => Object.hasOwn(data.stats, question.id));
  const wrong = answered.filter(question => !data.stats[question.id]).length;
  const favorites = pool.filter(question => data.favorites[question.id]).length;
  const accuracy = answered.length ? `${Math.round(100 * (answered.length - wrong) / answered.length)}%` : '—';
  document.querySelector('#hero-description').textContent = `${books.length} 套题库 · ${fmt(questions.length)} 道原题，覆盖公共图片题和 ${books.length - 1} 个专项。`;
  const saved = data.practice[data.scope];
  const practice = saved && !saved.complete ? `继续顺序练习 · 第 ${saved.index + 1} 题` : '开始顺序练习';
  document.querySelector('#hero-practice').innerHTML = `${practice} <span aria-hidden="true">→</span>`;
  if (data.exam) main.querySelector('[data-action="exam-setup"]').textContent = '继续模拟考试';
  if (saved && !saved.complete) {
    main.querySelector('.hero-actions').insertAdjacentHTML('beforeend', '<button class="button hero-secondary" type="button" data-action="practice-reset">从头练习</button>');
  }
  document.querySelector('#stats').innerHTML = [['已练题目', fmt(answered.length)], ['最近作答正确率', accuracy], ['错题待练', fmt(wrong)], ['已收藏', fmt(favorites)]]
    .map(([label, value]) => `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`).join('');
  const select = document.querySelector('#book-select');
  select.innerHTML = '<option value="all">全部题库</option>' + books.map(book => `<option value="${book.id}">${esc(book.name)}</option>`).join('');
  select.value = data.scope;
  const modes = [
    ['practice', '≡', '按原题顺序作答，自动保存进度'],
    ['exam-setup', '◷', '随机组卷，计时并在交卷后评分'],
    ['study', '✓', '直接查看正确选项，快速过题'],
    ['wrong', '↻', `当前范围 ${fmt(wrong)} 道错题，答对后移出`],
  ];
  document.querySelector('#mode-grid').innerHTML = modes.map(([action, icon, detail]) => `<button class="mode-card" type="button" data-action="${action}"><span class="mode-icon" aria-hidden="true">${icon}</span><strong>${modeNames[action] || '模拟考试'}</strong><small>${detail}</small></button>`).join('');
  document.querySelector('#search-input').value = searchQuery;
  document.querySelector('#bank-count').textContent = `${books.length} 套 · ${fmt(questions.length)} 题`;
  document.querySelector('#bank-grid').innerHTML = books.map(book => `<button type="button" class="bank-card" data-action="select-bank" data-book="${book.id}" aria-pressed="${book.id === data.scope}"><strong>${esc(book.name)}</strong><small><span>${fmt(book.questions.length)} 题</span><span>${book.id === data.scope ? '已选中' : '选择题库'}</span></small></button>`).join('');
  updateNav();
  if (restoreFocus) {
    main.focus({preventScroll: true});
    window.scrollTo(0, 0);
  }
}

function selectBank(id, focus) {
  data.scope = id === 'all' || bankById.has(id) ? id : 'all';
  save();
  showHome(false);
  if (focus === 'select') document.querySelector('#book-select').focus();
  else main.querySelector(`[data-book="${data.scope}"]`)?.focus({preventScroll: true});
  announce(data.scope === 'all' ? '已选择全部题库' : `已选择${bankById.get(data.scope).name}`);
}

function start(mode, pool = scoped(data.scope), startFresh = false) {
  if (!pool.length) {
    const text = {wrong: '当前范围没有待练错题。', favorites: '答题时点「收藏」，可以在这里复习。', search: '没有找到匹配的题目，可以换个关键词或扩大练习范围。'}[mode];
    openDialog(modeNames[mode], `<p>${text || '当前范围没有题目。'}</p>`, '');
    return;
  }
  let progress = mode === 'practice' && !startFresh ? data.practice[data.scope] : null;
  if (progress?.complete) progress = null;
  session = {
    mode, scope: data.scope, ids: pool.map(q => q.id), index: Math.min(progress?.index || 0, pool.length - 1),
    selections: progress?.choices || {}, submitted: progress?.submitted || {},
  };
  rememberPractice();
  showQuiz();
}

function rememberPractice(complete = false) {
  if (session?.mode !== 'practice') return;
  const {scope, index, selections, submitted} = session;
  data.practice[scope] = {index, choices: selections, submitted, complete};
  save();
}

function examSetup() {
  if (data.exam) {
    session = data.exam;
    if (Date.now() >= session.deadline) finishExam();
    else showQuiz();
    return;
  }
  const available = examPool().length;
  openDialog('模拟考试', `<form id="exam-form" class="dialog-content">
    <p>范围为${esc(bankById.get(data.scope)?.name || '全部题库')}。每题等分，满分 100 分。</p>
    <label>题量<select name="size">${[20, 50, 100].filter(size => size <= available).map(size => `<option value="${size}"${size === 50 ? ' selected' : ''}>${size} 题</option>`).join('')}${available < 20 ? `<option value="${available}">${available} 题</option>` : ''}</select></label>
    <label>限时<select name="minutes"><option value="20">20 分钟</option><option value="45" selected>45 分钟</option><option value="60">60 分钟</option></select></label>
    </form>`, '<button class="button primary" type="submit" form="exam-form">开始考试</button>');
}

function examPool() {
  const used = new Set();
  return scoped(data.scope).filter(question => {
    if (question.figures.length || question.options.some(option => option.figures.length)) return true;
    const key = [question.stem, ...question.options.map(option => option.text)].join('\0').replace(/\s/g,'');
    if (used.has(key)) return false;
    used.add(key);
    return true;
  });
}

function startExam(size, minutes) {
  const pool = examPool();
  for (let index = pool.length - 1; index > 0; index--) {
    const random = Math.floor(Math.random() * (index + 1));
    [pool[index], pool[random]] = [pool[random], pool[index]];
  }
  session = {mode: 'exam', scope: data.scope, ids: pool.slice(0, size).map(q => q.id), index: 0,
    deadline: Date.now() + minutes * 60000, selections: {}};
  data.exam = session;
  save();
  dialog.close();
  showQuiz();
}

function showQuiz() {
  page = 'quiz';
  main.replaceChildren(document.querySelector('#quiz-template').content.cloneNode(true));
  if (session.mode === 'exam-review') {
    const back = main.querySelector('[data-action="home"]');
    back.dataset.action = 'exam-result';
    back.textContent = '← 返回成绩';
  }
  renderQuestion();
  updateNav();
  if (page === 'quiz') jumpToQuestion();
}

function figures(images, alt) {
  return images.map((image, index) => `<img class="question-image" data-figure="${image.file}" width="${image.width}" height="${image.height}" alt="${esc(alt)}${images.length > 1 ? ` ${index + 1}` : ''}">`).join('');
}

function renderQuestion() {
  const question = byId.get(session.ids[session.index]);
  const selection = session.selections[question.id] || [];
  const isExam = session.mode === 'exam';
  const isStudy = session.mode === 'study';
  const review = session.mode === 'exam-review';
  const graded = isStudy || review || (!isExam && session.submitted[question.id]);
  const favorite = Boolean(data.favorites[question.id]);
  document.querySelector('#mode-name').textContent = session.mode === 'search' ? `搜索结果 · ${searchQuery}` : modeNames[session.mode];
  document.querySelector('#position').textContent = `${fmt(session.index + 1)} / ${fmt(session.ids.length)}`;
  const progress = document.querySelector('#progress');
  progress.max = session.ids.length;
  progress.value = session.index + 1;
  progress.setAttribute('aria-label', '当前题目位置');
  const display = question.options.map(option => {
    const selected = selection.includes(option.key);
    const matching = question.answer.includes(option.key);
    const state = graded && matching ? 'correct' : graded && selected ? 'incorrect' : selected ? 'chosen' : '';
    const label = graded && matching ? '正确选项' : graded && selected ? '你的选择' : '';
    return `<button type="button" data-action="option" data-key="${option.key}" class="option ${state}" aria-pressed="${selected}"${graded ? ' disabled' : ''}>
      <span class="option-letter">${option.key}</span><span class="option-content">${esc(option.text)}${figures(option.figures, `选项 ${option.key} 原题图`)}${label ? `<span class="option-status">${label}</span>` : ''}</span></button>`;
  }).join('');
  const right = graded && correct(question.answer, selection);
  const outcome = isStudy ? '正确答案' : !selection.length ? '未作答 · 正确答案' : right ? '回答正确 · 正确答案' : '回答错误 · 正确答案';
  const answer = graded ? `<p class="answer-note${!isStudy && !right ? ' error' : ''}">${outcome} <strong>${question.answer.join('、')}</strong>${review && selection.length ? `　你的选择 ${selection.join('、')}` : ''}</p>` : '';
  const hint = question.type === '多选题' ? (isExam ? '可选多个答案，选择后自动保存' : '可选多个答案，选完后确认答案') : '';
  const book = bankById.get(question.bookId);
  document.querySelector('#question-card').innerHTML = `<div class="question-meta"><span class="tag">${question.type}</span><span class="muted">${esc(question.chapter)} · 原题第 ${question.number} 题</span><button type="button" class="button secondary compact favorite" data-action="favorite" aria-pressed="${favorite}">${favorite ? '★ 已收藏' : '☆ 收藏'}</button></div>
    <h1 id="question-title" class="question-title" tabindex="-1">${esc(question.stem)}</h1>${!graded && hint ? `<p class="question-hint">${hint}</p>` : ''}
    ${figures(question.figures, '题干原图')}<div class="options" role="group" aria-label="答案选项">${display}</div>${answer}
    <p class="source-line">来源 · ${esc(book.source)} · PDF 第 ${question.page} 页</p>`;
  hydrateFigures();
  const first = session.index === 0;
  const last = session.index === session.ids.length - 1;
  const confirmation = !graded && !isExam && question.type === '多选题';
  const nextLabel = last ? (review ? '返回成绩' : '完成练习') : '下一题 →';
  document.querySelector('#quiz-controls').innerHTML = `<button class="button secondary" type="button" data-action="previous"${first ? ' disabled' : ''}>← 上一题</button>
    <div class="controls-right">${confirmation ? `<button class="button primary" type="button" data-action="confirm-answer"${selection.length ? '' : ' disabled'}>确认答案</button>` : ''}
    ${isExam && last ? '' : `<button class="button ${confirmation ? 'secondary' : 'primary'}" type="button" data-action="next">${nextLabel}</button>`}
    ${isExam ? '<button class="button primary" type="button" data-action="exam-submit">交卷</button>' : ''}</div>`;
  renderSheet(document.querySelector('#sheet-inline'));
  updateTimer();
}

function renderSheet(target) {
  const blockSize = 80;
  const length = session.ids.length;
  const first = sheetBlock * blockSize;
  const end = Math.min(first + blockSize, length);
  const answered = session.ids.filter(id => session.mode === 'exam' || session.mode === 'exam-review' ? session.selections[id]?.length : session.submitted?.[id]).length;
  target.innerHTML = `<p class="sheet-summary">${session.mode === 'study' ? '点击题号跳转' : `已答 ${fmt(answered)} / ${fmt(length)}`}</p><div class="sheet-grid">${session.ids.slice(first, end).map((id, offset) => {
    const index = first + offset;
    const answered = session.selections[id]?.length && (session.mode === 'exam' || session.mode === 'exam-review' || session.submitted?.[id]);
    const wrong = answered && session.mode !== 'exam' && !correct(byId.get(id).answer, session.selections[id]);
    const status = wrong ? ' · 错误' : answered ? ' · 已答' : '';
    return `<button class="sheet-number ${wrong ? 'wrong' : answered ? 'answered' : ''}" type="button" data-action="jump" data-index="${index}" aria-label="第 ${index + 1} 题${status}"${index === session.index ? ' aria-current="true"' : ''}>${index + 1}</button>`;
  }).join('')}</div>
    ${length > blockSize ? `<div class="sheet-jump"><button class="button secondary compact" type="button" data-action="sheet-page" data-offset="-1" aria-label="上一组题号"${first === 0 ? ' disabled' : ''}>‹</button><span class="muted">${first + 1}–${end}</span><button class="button secondary compact" type="button" data-action="sheet-page" data-offset="1" aria-label="下一组题号"${end === length ? ' disabled' : ''}>›</button></div>` : ''}
    <form class="sheet-jump" data-form="jump"><input type="number" name="number" min="1" max="${length}" placeholder="题号" aria-label="跳转题号" required><button class="button secondary compact" type="submit">跳转</button></form>`;
}

function jumpToQuestion() {
  sheetBlock = Math.floor(session.index / 80);
  renderSheet(document.querySelector('#sheet-inline'));
  document.querySelector('#question-title').focus({preventScroll: true});
  window.scrollTo(0, 0);
}

function jump(index) {
  if (!Number.isInteger(index) || index < 0 || index >= session.ids.length) return;
  if (dialog.open) dialog.close();
  session.index = index;
  rememberPractice();
  if (session.mode === 'exam') save();
  renderQuestion();
  if (page === 'quiz') jumpToQuestion();
}

function choose(key) {
  const question = byId.get(session.ids[session.index]);
  const previous = session.selections[question.id] || [];
  if (question.type === '多选题') {
    session.selections[question.id] = previous.includes(key) ? previous.filter(letter => letter !== key) : [...previous, key].sort();
  } else {
    session.selections[question.id] = [key];
    if (session.mode !== 'exam') {
      submitAnswer();
      return;
    }
  }
  if (session.mode === 'exam') save();
  else rememberPractice();
  renderQuestion();
  main.querySelector(`[data-key="${key}"]`)?.focus({preventScroll: true});
}

function submitAnswer() {
  const id = session.ids[session.index];
  const question = byId.get(id);
  const selection = session.selections[id] || [];
  if (session.submitted[id] || !selection.length) return;
  session.submitted[id] = true;
  data.stats[id] = correct(question.answer, selection);
  rememberPractice();
  save();
  renderQuestion();
  updateNav();
  announce(`${data.stats[id] ? '回答正确' : '回答错误'}，正确答案 ${question.answer.join('、')}`);
  main.querySelector('[data-action="next"]')?.focus({preventScroll: true});
}

function favorite() {
  const id = session.ids[session.index];
  if (data.favorites[id]) delete data.favorites[id];
  else data.favorites[id] = true;
  save();
  updateNav();
  const button = main.querySelector('[data-action="favorite"]');
  button.setAttribute('aria-pressed', String(Boolean(data.favorites[id])));
  button.textContent = data.favorites[id] ? '★ 已收藏' : '☆ 收藏';
}

function updateTimer() {
  if (session?.mode !== 'exam') return;
  const seconds = Math.ceil((session.deadline - Date.now()) / 1000);
  if (seconds <= 0) {
    finishExam();
    return;
  }
  const timer = document.querySelector('#timer');
  if (!timer) return;
  timer.hidden = false;
  timer.classList.toggle('urgent', seconds <= 60);
  timer.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  timer.setAttribute('aria-label', `剩余 ${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒`);
}

let examResult = null;

function finishExam() {
  examResult = session;
  for (const id of examResult.ids) {
    const selection = examResult.selections[id] || [];
    if (selection.length) data.stats[id] = correct(byId.get(id).answer, selection);
  }
  data.exam = null;
  save();
  if (dialog.open) dialog.close();
  showExamResult();
}

function showExamResult() {
  const {ids, selections} = examResult;
  const right = ids.filter(id => correct(byId.get(id).answer, selections[id] || [])).length;
  const missed = ids.filter(id => !selections[id]?.length).length;
  const wrong = ids.length - right - missed;
  page = 'result';
  session = null;
  main.innerHTML = `<section class="result-card"><h1>模拟考试成绩</h1><strong class="score">${Math.round(right * 100 / ids.length)} 分</strong><p>共 ${ids.length} 题 · 答对 ${right} · 答错 ${wrong} · 未答 ${missed}</p>
    <div class="result-actions"><button class="button primary" type="button" data-action="exam-review">查看试卷</button>
    ${wrong ? '<button class="button secondary" type="button" data-action="exam-retry">重练本次错题</button>' : ''}<button class="button secondary" type="button" data-action="home">返回首页</button></div></section>`;
  updateNav();
  main.focus();
  window.scrollTo(0, 0);
}

function finishPractice() {
  if (session.mode === 'exam-review') {
    showExamResult();
    return;
  }
  const completion = session.mode === 'practice';
  const attempted = session.ids.filter(id => session.submitted[id]);
  const right = attempted.filter(id => correct(byId.get(id).answer, session.selections[id])).length;
  rememberPractice(completion);
  page = 'result';
  main.innerHTML = `<section class="result-card"><h1>${modeNames[session.mode]}结束</h1><p>${session.mode === 'study' ? `本组共 ${fmt(session.ids.length)} 题。` : `本组共 ${fmt(session.ids.length)} 题，已答 ${fmt(attempted.length)} 题，答对 ${fmt(right)} 题。`}</p>
    <div class="result-actions"><button class="button primary" type="button" data-action="home">返回首页</button>${completion ? '<button class="button secondary" type="button" data-action="practice-fresh">从头再练</button>' : ''}</div></section>`;
  main.focus();
  window.scrollTo(0, 0);
}

function openDialog(title, content, actions) {
  if (dialog.open) dialog.close();
  dialog.innerHTML = `<h2 id="dialog-title">${title}</h2><div class="dialog-content">${content}</div><div class="dialog-actions"><button class="button secondary" type="button" data-action="close-dialog">${actions ? '取消' : '关闭'}</button>${actions}</div>`;
  dialog.showModal();
}

document.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button || button.disabled) return;
  const {action} = button.dataset;
  switch (action) {
    case 'home': showHome(); break;
    case 'select-bank': selectBank(button.dataset.book, 'card'); break;
    case 'practice': start('practice'); break;
    case 'practice-reset': openDialog('从头练习', '<p>当前范围的顺序练习将从第 1 题开始。已记录的错题和收藏会保留。</p>', '<button class="button primary" type="button" data-action="practice-fresh">重新开始</button>'); break;
    case 'practice-fresh': if (dialog.open) dialog.close(); start('practice', scoped(data.scope), true); break;
    case 'study': start('study'); break;
    case 'wrong': start('wrong', (button.closest('nav') ? questions : scoped(data.scope)).filter(q => data.stats[q.id] === false)); break;
    case 'favorites': start('favorites', questions.filter(q => data.favorites[q.id])); break;
    case 'exam-setup': examSetup(); break;
    case 'exam-submit': {
      const left = session.ids.filter(id => !session.selections[id]?.length).length;
      openDialog('确认交卷', `<p>${left ? `还有 ${left} 题未答，交卷后按零分计。` : '已完成所有题目。'}</p>`, '<button class="button primary" type="button" data-action="exam-finish">交卷并查看成绩</button>');
      break;
    }
    case 'exam-finish': finishExam(); break;
    case 'exam-result': showExamResult(); break;
    case 'exam-review': session = {...examResult, mode: 'exam-review', index: 0}; showQuiz(); break;
    case 'exam-retry': start('wrong', examResult.ids.filter(id => examResult.selections[id]?.length && !correct(byId.get(id).answer, examResult.selections[id])).map(id => byId.get(id))); break;
    case 'option': choose(button.dataset.key); break;
    case 'confirm-answer': submitAnswer(); break;
    case 'favorite': favorite(); break;
    case 'previous': jump(session.index - 1); break;
    case 'next': if (session.index + 1 < session.ids.length) jump(session.index + 1); else finishPractice(); break;
    case 'jump': jump(Number(button.dataset.index)); break;
    case 'sheet': {
      sheetBlock = Math.floor(session.index / 80);
      openDialog('答题卡', '<div id="sheet-modal"></div>', '');
      renderSheet(document.querySelector('#sheet-modal'));
      break;
    }
    case 'sheet-page': {
      sheetBlock += Number(button.dataset.offset);
      const target = dialog.open ? document.querySelector('#sheet-modal') : document.querySelector('#sheet-inline');
      renderSheet(target);
      target.querySelector('.sheet-number')?.focus();
      break;
    }
    case 'close-dialog': dialog.close(); break;
  }
});

document.addEventListener('change', event => {
  if (event.target.id === 'book-select') selectBank(event.target.value, 'select');
});

document.addEventListener('submit', event => {
  const form = event.target;
  event.preventDefault();
  if (form.id === 'search-form') {
    searchQuery = document.querySelector('#search-input').value.trim();
    if (!searchQuery) return;
    const terms = searchQuery.toLowerCase().split(/\s+/);
    const pool = scoped(data.scope).filter(q => {
      const text = [q.stem, ...q.options.map(option => option.text)].join(' ').toLowerCase();
      return terms.every(term => text.includes(term));
    });
    start('search', pool);
  } else if (form.id === 'exam-form') {
    const values = new FormData(form);
    startExam(Number(values.get('size')), Number(values.get('minutes')));
  } else if (form.dataset.form === 'jump') {
    jump(Number(new FormData(form).get('number')) - 1);
  }
});

if (questions.length) {
  showHome(false);
  setInterval(updateTimer, 250);
} else {
  main.textContent = '题库文件未能加载。请确认 index.html、bank.js 和 figures 文件夹位于同一个目录。';
}

}).catch(() => {
  document.querySelector("#main").textContent = "题库载入失败，请刷新或使用新版浏览器。";
});
