import { FlatList, Text, View } from 'react-native';

import { gql } from '@apollo/client';
import { useSuspenseQuery } from '@apollo/client/react';
import { Suspense } from 'react';

export default function HomeScreen() {
  return <ParentComponent />;
}

const GET_LOCATIONS = gql`
  query GetLocations {
    locations {
      id
      name
      description
      photo
    }
  }
`;

const GET_REVIEW = gql`
  query GetReview {
    latestReviews {
      id
      comment
    }
  }
`;

function ParentComponent() {
  useSuspenseQuery(GET_LOCATIONS, { fetchPolicy: 'network-only' });
  return (
    <>
      <FirstChild />
      <Suspense>
        <SecondChild />
      </Suspense>
    </>
  );
}

function FirstChild() {
  return (
    <FlatList data={[1, 2, 3]} renderItem={({ item }) => <Text>{item}</Text>} />
  );
}

function SecondChild() {
  useSuspenseQuery(GET_REVIEW, { fetchPolicy: 'network-only' });
  return (
    <View>
      <Text>SecondChild Child Content</Text>
    </View>
  );
}
