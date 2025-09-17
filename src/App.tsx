import React from 'react';
import { ApolloProvider } from '@apollo/client/react';
import { client } from './services/graphql';
import { Layout } from './components/Layout';
import { NoteList } from './components/NoteList';

function App() {
  return (
    <ApolloProvider client={client}>
      <Layout>
        <NoteList />
      </Layout>
    </ApolloProvider>
  );
}

export default App;
