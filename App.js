import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Platform,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const CONTAINER_MARGIN = 12;
const MAX_DASHBOARD_WIDTH = 650; // Maximum width for dashboard on large screens
const CONTAINER_WIDTH = Math.min((width - CONTAINER_MARGIN * 6) / 2, (MAX_DASHBOARD_WIDTH - CONTAINER_MARGIN * 6) / 2);
const CONTAINER_HEIGHT = 160;

export default function App() {
  const [selectedActivity, setSelectedActivity] = useState(null);

  const handleContainerPress = (activity) => {
    setSelectedActivity(activity);
  };

  const handleBack = () => {
    setSelectedActivity(null);
  };

  const ActivityContainer = ({ 
    icon, 
    iconLibrary, 
    iconColor, 
    title, 
    subtitle, 
    backgroundColor, 
    onPress 
  }) => (
    <TouchableOpacity
      style={
        [styles.container, 
        { width: CONTAINER_WIDTH, 
          height: CONTAINER_HEIGHT }]
        }
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconCircle, { backgroundColor }]}>
        {iconLibrary === 'Ionicons' && <Ionicons name={icon} size={32} color="#fff" />}
        {iconLibrary === 'MaterialIcons' && <MaterialIcons name={icon} size={32} color="#fff" />}
        {iconLibrary === 'FontAwesome5' && <FontAwesome5 name={icon} size={32} color="#fff" />}
      </View>
      <Text style={styles.titleText}>{title}</Text>
      <Text style={styles.subtitleText}>{subtitle}</Text>
    </TouchableOpacity>
  );

  if (selectedActivity) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerText}>Main Menu</Text>
          <View style={styles.backButtonPlaceholder} />
        </View>
        <View style={styles.activityView}>
          <Text style={styles.activityText}>{selectedActivity}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerText}>HomeDashboard</Text>
      </View>
      <View style={styles.dashboard}>
        <View style={styles.dashboardContent}>
          {/* Row 1 */}
          <View style={styles.row}>
          <ActivityContainer
            icon="wallet"
            iconLibrary="Ionicons"
            iconColor="#fff"
            title="Finance"
            subtitle="manage your financial tasks"
            backgroundColor="#5B7CFF"
            onPress={() => handleContainerPress('Finance Management')}
          />
          <ActivityContainer
            icon="lightbulb"
            iconLibrary="MaterialIcons"
            iconColor="#fff"
            title="Projects"
            subtitle="view your project ideas"
            backgroundColor="#FF6B9D"
            onPress={() => handleContainerPress('Project Ideas')}
          />
        </View>

        {/* Row 2 */}
        <View style={styles.row}>
          <ActivityContainer
            icon="create"
            iconLibrary="Ionicons"
            iconColor="#fff"
            title="Create"
            subtitle="add new items or content"
            backgroundColor="#00C896"
            onPress={() => handleContainerPress('Create New Item')}
          />
          <ActivityContainer
            icon="link"
            iconLibrary="MaterialIcons"
            iconColor="#fff"
            title="Resources"
            subtitle="access your saved links"
            backgroundColor="#FFB84D"
            onPress={() => handleContainerPress('Resource Links')}
          />
        </View>

        {/* Row 3 - Full Width */}
        <View style={styles.row}>
          <TouchableOpacity
            style={[
              styles.container,
              {
                width: '100%',
                maxWidth: MAX_DASHBOARD_WIDTH - CONTAINER_MARGIN * 4,
                height: CONTAINER_HEIGHT,
              },
            ]}
            onPress={() => handleContainerPress('Network Settings')}
            activeOpacity={0.7}
          >
            <View style={[styles.iconCircle, { backgroundColor: '#6C5CE7' }]}>
              <Ionicons name="settings" size={30} color="#fff" />
            </View>
            <Text style={styles.titleText}>Settings</Text>
            <Text style={styles.subtitleText}>configure your preferences</Text>
          </TouchableOpacity>
        </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#6366F1',
    paddingVertical: 18,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      android: {
        elevation: 4,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
    }),
  },
  headerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  backButton: {
    width: 40,
    alignItems: 'center',
  },
  backButtonPlaceholder: {
    width: 40,
  },
  dashboard: {
    flex: 1,
    padding: CONTAINER_MARGIN,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
  },
  dashboardContent: {
    width: '100%',
    maxWidth: MAX_DASHBOARD_WIDTH,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: CONTAINER_MARGIN * 2,
    gap: CONTAINER_MARGIN * 2,
  },
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      android: {
        elevation: 3,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
    }),
  },
  iconCircle: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  titleText: {
    color: '#1F2937',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitleText: {
    color: '#6B7280',
    fontSize: 13,
    textAlign: 'center',
  },
  activityView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  activityText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1F2937',
  },
});

