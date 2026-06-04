import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, Keyboard } from 'react-native';

const DUMMY_PRODUCTS = [
  { id: '1', nama: 'Laptop ASUS VivoBook', kategori: 'Elektronik', harga: 7500000 },
  { id: '2', nama: 'Laptop Lenovo ThinkPad', kategori: 'Elektronik', harga: 9200000 },
  { id: '3', nama: 'Mouse Wireless Logitech', kategori: 'Aksesori', harga: 250000 },
];

const fetchDataDariServer = async (keyword) => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  const kw = keyword.toLowerCase().trim();
  return DUMMY_PRODUCTS.filter(
    (item) => item.nama.toLowerCase().includes(kw) || item.kategori.toLowerCase().includes(kw)
  );
};

export default function App() {
  const [keyword, setKeyword] = useState('');
  const [hasil, setHasil] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCari = useCallback(async () => {
    setLoading(true);
    const data = await fetchDataDariServer(keyword);
    setHasil(data);
    setLoading(false);
  }, [keyword]);

  return (
    <SafeAreaView style={{flex:1,padding:20}}>
      <StatusBar />
      <Text style={{fontSize:22,fontWeight:'bold'}}>Cari Data Produk</Text>
      <TextInput
        style={{borderWidth:1,padding:10,marginVertical:10}}
        value={keyword}
        onChangeText={setKeyword}
        placeholder="Cari produk..."
      />
      <TouchableOpacity onPress={handleCari} style={{backgroundColor:'#2563EB',padding:10}}>
        <Text style={{color:'#fff'}}>Cari</Text>
      </TouchableOpacity>
      {loading && <ActivityIndicator size="large" />}
      <FlatList
        data={hasil}
        keyExtractor={(i)=>i.id}
        renderItem={({item})=><Text>{item.nama} - Rp {item.harga}</Text>}
      />
    </SafeAreaView>
  );
}
