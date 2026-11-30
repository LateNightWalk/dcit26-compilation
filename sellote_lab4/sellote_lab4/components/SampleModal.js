import React from 'react';
import { Modal, View, Text, Image, ScrollView, Button, StyleSheet } from 'react-native';
import snackIcon from '../assets/snack-icon.png';

export default function SampleModal({ visible, onClose }) {
  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.modalContainer}>
        {/* Image at the center-top portion */}
        <Image
          source={require('../assets/snack-icon.png')}
          style={styles.logo}
          resizeMode='contain'
        />

        {/* ScrollView containing long random text */}
        <ScrollView style={styles.scrollArea}>
          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
            nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
            fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
            {'\n\n'}
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
            doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
            veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam
            voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur
            magni dolores eos qui ratione voluptatem sequi nesciunt.
            {'\n\n'}
            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis
            praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias
            excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui
            officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem
            rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est
            eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere
            possimus, omnis voluptas assumenda est, omnis dolor repellendus.
          </Text>
        </ScrollView>

        {/* Close button at the bottom */}
        <View style={styles.buttonWrapper}>
          <Button title="CLOSE" color="#d9534f" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    padding: 24,
    paddingTop: 40,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  logo: {
    width: 80,
    height: 80,
    minHeight: 80,
    flexShrink: 0,
    marginBottom: 20,
    backgroundColor: '#222', // Ensures visibility even while loading',
  },
  scrollArea: {
    flex: 1,
    width: '100%',
    marginBottom: 20,
  },
  bodyText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'justify',
    color: '#333',
  },
  buttonWrapper: {
    width: 120,
    marginBottom: 10,
  },
});