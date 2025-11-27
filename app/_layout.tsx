import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import React from 'react';

const client = new ApolloClient({
  link: new HttpLink({ uri: 'https://flyby-router-demo.herokuapp.com/' }),
  cache: new InMemoryCache(),
});

export default function RootLayout() {
  return (
    <ApolloProvider client={client}>
      <Stack />
      <StatusBar style="auto" />
    </ApolloProvider>
  );
}
