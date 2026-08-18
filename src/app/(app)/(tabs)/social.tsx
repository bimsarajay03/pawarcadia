import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ScreenScaffold } from '@/components/app/screen-scaffold';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';

export default function SocialScreen() {
  const theme = useTheme();
  const {
    instants,
    viewInstant,
    friendRequests,
    acceptFriendRequest,
    declineFriendRequest,
    posts,
    toggleLike,
    suggestions,
    toggleSuggestion,
  } = usePetStore();
  const [showSuggestions, setShowSuggestions] = useState(false);

  return (
    <ScreenScaffold title="Social">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.storiesRow}
        style={styles.storiesWrap}>
        {instants.map((inst) => (
          <Pressable key={inst.id} onPress={() => viewInstant(inst.id)} style={styles.storyItem}>
            <View
              style={[
                styles.storyAvatar,
                {
                  backgroundColor: theme.neutral[200],
                  borderColor: inst.viewed ? theme.divider : theme.pink,
                },
              ]}>
              <AppText variant="cardTitle" style={{ color: theme.neutral[900] }}>
                {inst.name.slice(0, 1)}
              </AppText>
            </View>
            <AppText variant="caption" numberOfLines={1} style={styles.storyLabel}>
              {inst.name}
            </AppText>
          </Pressable>
        ))}
      </ScrollView>

      {friendRequests.length > 0 ? (
        <View style={styles.section}>
          <AppText variant="sectionLabel" style={styles.sectionLabel}>
            Friend requests
          </AppText>
          {friendRequests.map((req) => (
            <View key={req.id} style={[styles.requestRow, { backgroundColor: theme.surface }]}>
              <View style={[styles.avatar, { backgroundColor: theme.neutral[200] }]}>
                <AppText variant="cardTitle" style={{ color: theme.neutral[900] }}>
                  {req.name.slice(0, 1)}
                </AppText>
              </View>
              <View style={styles.flex1}>
                <AppText variant="bodyStrong">{req.name}</AppText>
                <AppText variant="caption" color="textMuted">
                  {req.species} · {req.mutuals} mutual friend{req.mutuals === 1 ? '' : 's'}
                </AppText>
              </View>
              <View style={styles.requestActions}>
                <Button label="Accept" onPress={() => acceptFriendRequest(req.id)} />
                <Button label="Decline" variant="ghost" onPress={() => declineFriendRequest(req.id)} />
              </View>
            </View>
          ))}
        </View>
      ) : null}

      <View style={styles.section}>
        {posts.map((post) => (
          <View key={post.id} style={[styles.postCard, { backgroundColor: theme.surface }]}>
            <View style={styles.postHeader}>
              <View style={[styles.avatar, { backgroundColor: theme.neutral[200] }]}>
                <AppText variant="bodyStrong" style={{ color: theme.neutral[900] }}>
                  {post.pet.slice(0, 1)}
                </AppText>
              </View>
              <View style={styles.flex1}>
                <AppText variant="bodyStrong">{post.pet}</AppText>
                <AppText variant="caption" color="textMuted">
                  {post.species}
                </AppText>
              </View>
              <View style={[styles.kindTag, { backgroundColor: theme.neutral[200] }]}>
                <Ionicons
                  name={post.kind === 'Video' ? 'videocam-outline' : 'image-outline'}
                  size={12}
                  color={theme.neutral[700]}
                />
              </View>
            </View>

            <View style={[styles.mediaPlaceholder, { backgroundColor: theme.neutral[300] }]}>
              <Ionicons name="paw" size={28} color={theme.neutral[500]} />
            </View>

            <AppText variant="bodySmall" style={styles.caption}>
              {post.caption}
            </AppText>

            <View style={styles.postFooter}>
              <Pressable onPress={() => toggleLike(post.id)} style={styles.footerAction}>
                <Ionicons
                  name={post.liked ? 'heart' : 'heart-outline'}
                  size={18}
                  color={post.liked ? theme.pink : theme.textMuted}
                />
                <AppText variant="caption" color="textMuted">
                  {post.likes}
                </AppText>
              </Pressable>
              <View style={styles.footerAction}>
                <Ionicons name="chatbubble-outline" size={16} color={theme.textMuted} />
                <AppText variant="caption" color="textMuted">
                  {post.comments}
                </AppText>
              </View>
            </View>
          </View>
        ))}
      </View>

      <Button
        label={showSuggestions ? 'Hide suggestions' : 'Find pet friends'}
        variant="secondary"
        fullWidth
        onPress={() => setShowSuggestions((s) => !s)}
        style={styles.suggestionsToggle}
      />

      {showSuggestions ? (
        <View style={styles.section}>
          {suggestions.map((sug) => (
            <View key={sug.id} style={[styles.row, { borderBottomColor: theme.divider }]}>
              <View style={[styles.avatar, { backgroundColor: theme.neutral[200] }]}>
                <AppText variant="bodyStrong" style={{ color: theme.neutral[900] }}>
                  {sug.name.slice(0, 1)}
                </AppText>
              </View>
              <View style={styles.flex1}>
                <AppText variant="bodyStrong">{sug.name}</AppText>
                <AppText variant="caption" color="textMuted">
                  {sug.species}
                </AppText>
              </View>
              <Button
                label={sug.sent ? 'Requested' : 'Add friend'}
                variant={sug.sent ? 'secondary' : 'primary'}
                onPress={() => toggleSuggestion(sug.id)}
              />
            </View>
          ))}
        </View>
      ) : null}
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  storiesWrap: { flexGrow: 0, marginBottom: Spacing[4] },
  storiesRow: { gap: Spacing[3] },
  storyItem: { width: 60, alignItems: 'center', gap: 4 },
  storyAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyLabel: { maxWidth: 60 },
  section: { marginBottom: Spacing[6] - 2, gap: Spacing[2] + 2 },
  sectionLabel: { marginBottom: 2 },
  requestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    padding: Spacing[3],
    borderRadius: Radius.md,
  },
  requestActions: { gap: 6 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postCard: {
    borderRadius: Radius.md,
    padding: Spacing[3] + 2,
    gap: Spacing[2] + 2,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[2] + 2,
  },
  kindTag: {
    width: 26,
    height: 26,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaPlaceholder: {
    height: 160,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caption: {},
  postFooter: {
    flexDirection: 'row',
    gap: Spacing[4],
  },
  footerAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  suggestionsToggle: { marginBottom: Spacing[4] },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
});
